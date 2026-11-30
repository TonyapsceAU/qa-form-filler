document.addEventListener(
    "DOMContentLoaded",
    async () => {
        const scanBtn = document.getElementById(ELEMENT_IDS.SCAN_BUTTON);
        const highlightModeBtn = document.getElementById(ELEMENT_IDS.HIGHLIGHT_BUTTON);
        const clearHighlightBtn = document.getElementById(ELEMENT_IDS.CLEAR_HIGHLIGHT_BUTTON);
        const exportAllBtn = document.getElementById(ELEMENT_IDS.EXPOT_ALL_BUTTON);
        const exportCurretnBtn = document.getElementById(ELEMENT_IDS.EXPOT_CURRENT_BUTTON);
        const importBtn = document.getElementById(ELEMENT_IDS.IMPORT_BUTTON);
        const fillAllBtn = document.getElementById(ELEMENT_IDS.FILL_ALL_BUTTON);
        const fillCurBtn = document.getElementById(ELEMENT_IDS.FILL_CURRENT_BUTTON);

        const importFileInput = document.getElementById(ELEMENT_IDS.IMPORT_FILE_INPUT);
        const loadedFile = localStorage.getItem("loadedFile");

        await renderImportInfo(`
            <div class="infoBox">
                📄 Previously Loaded File:
                <b>${loadedFile}</b>
                <br>
                <small>Please import again before filling.</small>
            </div>
        `);
        
        scanBtn.addEventListener(
            "click",
            () => withDisabledButton(scanBtn,async () => {
                const result = await sendMessageToTab({action: ACTIONS.SCAN_FORM});
                if (result){
                    renderScanResults(result.response,result.tab.id);
                }
            })
        );
        
        importBtn.addEventListener("click",() => {importFileInput.click();});

        highlightModeBtn.addEventListener(
            "click",
            () => withDisabledButton(highlightModeBtn,async () => {
                await sendMessageToTab({action: ACTIONS.HIGHLIGHT_FORM});
            })
        );

        clearHighlightBtn.addEventListener(
            "click",
            () => withDisabledButton(clearHighlightBtn,async () => {
                await sendMessageToTab({action: ACTIONS.CLEAR_HIGHLIGHT});
            })
        );

        exportAllBtn.addEventListener(
            "click",
            () => withDisabledButton(exportAllBtn,async () => {
                await sendMessageToTab({action: ACTIONS.EXPORT_ALL_EXCEL});
            })
        );

        exportCurretnBtn.addEventListener(
            "click",
            () => withDisabledButton(exportCurretnBtn,async () => {
                await sendMessageToTab({action: ACTIONS.EXPORT_CURRENT_EXCEL});
            })
        );

        importFileInput.addEventListener(
            "change",
            (e) => withDisabledButton(importBtn,async () => {
                const files = [...e.target.files];
                if (files.length === 0) {
                    return;
                }
                let importedTestCases = 0;
                let importedSupportFiles = 0;
                for (const file of files){
                    if (file.size >MAX_FILE_SIZE_MB * 1024 * 1024){
                        alert(`"${file.name}" is too large.\n\n` +`Maximum supported size: ${MAX_FILE_SIZE_MB} MB`);
                        e.target.value = "";
                        return;
                    }
                    if (file.name.endsWith(".xlsx") ||file.name.endsWith(".xls")){
                        const existingTestCases = await getTestCases();
                        if (
                            existingTestCases[file.name] &&
                            !confirm(`A test case named "${file.name}" already exists.\n\nReplace it with this file?`)
                        ){
                            continue;
                        }
                        const buffer = await file.arrayBuffer();
                        const workbook = XLSX.read(buffer);
                        loadedImportRows = workbook.SheetNames.map(
                            sheetName => ({
                                sheetName,
                                importRows:XLSX.utils.sheet_to_json(workbook.Sheets[sheetName])})
                        );
                        loadedFileName = file.name;
                        await saveTestCase(loadedFileName,loadedImportRows);
                        importedTestCases++;
                    }else{
                        const existingSupportFiles = await getSupportFiles();
                        if (
                            existingSupportFiles[file.name] &&
                            !confirm(`A support file named "${file.name}" already exists.\n\nReplace it with this file?`)
                        ){
                            continue;
                        }
                        const imported = await saveSupportFile(file);
                        if (imported){
                            importedSupportFiles++;
                        }
                    }
                }
                if (importedTestCases){
                    localStorage.setItem("loadedFile",loadedFileName);
                }
                
                // await debugStorage();
                await renderTestCaseList();
                await renderSupportFileList();
                if (importedTestCases || importedSupportFiles){
                    await renderImportInfo(`
                        <div class="infoBox">
                            📁 Imported Test Cases: <b>${importedTestCases}</b>
                            <br>
                            📄 Support Files: <b>${importedSupportFiles}</b>
                            ${importedTestCases ? `<br>Last Loaded:<b>${loadedFileName}</b>` : ""}
                        </div>
                    `);
                }
                e.target.value = "";
            })
        );

        fillCurBtn.addEventListener(
            "click",
            () => withDisabledButton(fillCurBtn,async () => {
                if (!loadedImportRows || loadedImportRows.length === 0){
                    alert("Please load an Excel file first.");
                    return;
                }
                await sendMessageToTab({
                    action: ACTIONS.Fill_CURRENT_PAGE,
                    importRows: loadedImportRows,
                    fileName: loadedFileName
                });

            })
        );

        fillAllBtn.addEventListener(
            "click",
            () => withDisabledButton(fillAllBtn,async () => {
                if (!loadedImportRows || loadedImportRows.length === 0){
                    alert("Please load an Excel file first.");
                    return;
                }
                await sendMessageToTab({
                    action: ACTIONS.FILL_ALL,
                    importRows: loadedImportRows,
                    fileName: loadedFileName
                });

            })
        );

        await renderTestCaseList();
        await renderSupportFileList();
    });

async function getCurrentTab(){
    return await chrome.tabs.query({active: true,currentWindow: true});
}

let popupOperationInProgress = false;

async function withDisabledButton(button,operation){
    if (popupOperationInProgress || button.disabled){
        return;
    }

    popupOperationInProgress = true;
    const buttons = [...document.querySelectorAll("button")];
    const previousDisabledStates = buttons.map(actionButton => actionButton.disabled);
    buttons.forEach(actionButton => {
        actionButton.disabled = true;
    });
    button.setAttribute("aria-busy","true");
    try{
        await operation();
    }finally{
        buttons.forEach((actionButton,index) => {
            actionButton.disabled = previousDisabledStates[index];
        });
        button.removeAttribute("aria-busy");
        popupOperationInProgress = false;
    }
}

async function sendMessageToTab(message,tabId){
    try{
        let targetTabId = tabId;
        if (targetTabId === undefined){
            const [tab] = await getCurrentTab();
            targetTabId = tab?.id;
        }
        if (targetTabId === undefined){
            throw new Error("No active browser tab was found.");
        }

        const response = await chrome.tabs.sendMessage(targetTabId,message);
        if (response?.success === false){
            throw new Error(response.error || "The page could not complete the requested action.");
        }
        return {
            tab: {id: targetTabId},
            response
        };
    }catch(error){
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.log("[POPUP] Action failed",{action: message.action,error});
        if (/could not establish connection|receiving end does not exist/i.test(errorMessage)){
            alert("The extension cannot connect to this page.\n\nRefresh the page, then reopen the extension and try again.");
        }else{
            alert(`The extension action failed:\n${errorMessage}`);
        }
        return null;
    }
}

async function renderImportInfo(message){
    const importInfo = document.getElementById(ELEMENT_IDS.IMPORT_INFO);
    if (!importInfo){
        return;
    }
    importInfo.innerHTML = message;
}

function renderScanResults(scanResults,tabId){
    const resultContainer = document.getElementById(ELEMENT_IDS.RESULT_CONTAINER);
    resultContainer.innerHTML = "";
    scanResults.forEach(fieldInfo => {
        const resultRow = document.createElement("div");
        resultRow.className = "scanResultRow";
        resultRow.innerHTML = ` 
            <b>[${fieldInfo.fieldId}]</b>
            <br>
                <b>tag:</b>
                ${fieldInfo.tagName || "(empty)"}
            <br>

            <b>attributes:</b>
            <pre class="scanResultPre">
                ${JSON.stringify(fieldInfo.attributes, null, 2 )}
            </pre>

            <b>computed:</b>
            <pre class="scanResultPre">
                ${JSON.stringify(fieldInfo.computed,null,2)}
            </pre>

            <b>html:</b>
            <pre class="scanHtmlPreview">
                ${fieldInfo.parentHtml  || "(empty)"}
            </pre>
        `;

        const highlightButton = document.createElement("button");
        highlightButton.textContent = "Highlight";
        highlightButton.style.display = "block";
        highlightButton.style.marginTop = "4px";
        highlightButton.addEventListener(
            "click",
            () => withDisabledButton(highlightButton,async () => {
                console.log("Highlight clicked",fieldInfo);
                await sendMessageToTab(
                    {action: ACTIONS.HIGHLIGHT_FORM,fieldInfo},
                    tabId
                );
            })
        );
        resultRow.appendChild(highlightButton);
        resultContainer.appendChild(resultRow);
    });
}