function showImportOverlay(){
    showProgressOverlay("Importing Excel...");
}

let operationCancelled = false;

function showProgressOverlay(statusText){
    if (document.getElementById(IMPORT_OVERLAY_ID)){
        updateOperationProgress(0,1,statusText);
        return;
    }

    const overlayElement = document.createElement("div");
    overlayElement.id = IMPORT_OVERLAY_ID;
    overlayElement.innerHTML = `
        <div style="
            background:white;
            padding:20px 40px;
            border-radius:8px;
            font-size:16px;
            font-weight:bold;
            box-shadow:0 4px 12px rgba(0,0,0,.3);
        ">
            <div id="qa-import-status" aria-live="polite"></div>

            <div style="
                width:100%;
                height:20px;
                background:#eee;
                border-radius:10px;
                overflow:hidden;
                margin-top:12px;
            ">
                <div
                    id="qa-import-progress"
                    style="
                        width:0%;
                        height:100%;
                        background:#4caf50;
                        transition:width .2s;
                    ">
                </div>
            </div>

            <div
                id="qa-import-progress-text"
                style="
                    margin-top:8px;
                    text-align:center;
                ">
                0%
            </div>
            <button
                id="qa-import-cancel"
                type="button"
                style="
                    display:block;
                    margin:12px auto 0;
                    padding:6px 16px;
                    border:0;
                    border-radius:4px;
                    background:#b91c1c;
                    color:white;
                    font:inherit;
                    cursor:pointer;
                ">
                Cancel
            </button>
        </div>
    `;

    overlayElement.style.cssText = `
        position:fixed;
        inset:0;
        background:rgba(0,0,0,.35);
        display:flex;
        justify-content:center;
        align-items:center;
        z-index:2147483647;
    `;

    document.body.appendChild(overlayElement);
    operationCancelled = false;
    overlayElement.querySelector("#qa-import-cancel")
        ?.addEventListener("click",cancelCurrentOperation);
    updateOperationProgress(0,1,statusText);
}

function cancelCurrentOperation(){
    if (operationCancelled){
        return;
    }
    operationCancelled = true;
    const cancelButton = document.getElementById("qa-import-cancel");
    if (cancelButton){
        cancelButton.disabled = true;
        cancelButton.textContent = "Cancelling...";
    }
    const statusElement = document.getElementById("qa-import-status");
    if (statusElement){
        statusElement.textContent = "Cancelling operation...";
    }
}

function isOperationCancelled(){
    return operationCancelled;
}

async function waitForOperationDelay(durationMs){
    const endTime = Date.now() + durationMs;
    while (!operationCancelled && Date.now() < endTime){
        await new Promise(resolve =>
            setTimeout(resolve,Math.min(100,endTime - Date.now()))
        );
    }
    return !operationCancelled;
}

function hideImportOverlay(){
    document
        .getElementById(IMPORT_OVERLAY_ID)
        ?.remove();
    operationCancelled = false;
}

function showFillResultSummary(report){
    const overlayElement = document.createElement("div");
    overlayElement.id = IMPORT_OVERLAY_ID;
    overlayElement.style.cssText = `
        position:fixed;
        inset:0;
        background:rgba(0,0,0,.4);
        display:flex;
        justify-content:center;
        align-items:center;
        z-index:2147483647;
    `;

    const panel = document.createElement("div");
    panel.style.cssText = `
        background:white;
        padding:20px;
        border-radius:8px;
        width:min(560px, calc(100vw - 32px));
        max-height:80vh;
        overflow:auto;
        box-shadow:0 4px 12px rgba(0,0,0,.3);
        font:14px Arial,sans-serif;
        color:#1f2937;
    `;

    const title = document.createElement("h2");
    title.textContent = "Fill results";
    title.style.cssText = "margin:0 0 6px;font-size:18px";
    panel.appendChild(title);

    const fileName = document.createElement("div");
    fileName.textContent = report.fileName || "Imported workbook";
    fileName.style.cssText = "margin-bottom:12px;color:#475569;overflow-wrap:anywhere";
    panel.appendChild(fileName);

    const totals = document.createElement("div");
    totals.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px";
    [
        ["Filled",report.counts.filled,"#166534"],
        ["Replaced",report.counts.replaced,"#1d4ed8"],
        ["Skipped",report.counts.skipped,"#92400e"],
        ["Rejected",report.counts.rejected,"#b91c1c"]
    ].forEach(([label,count,color]) => {
        const badge = document.createElement("span");
        badge.textContent = `${label}: ${count}`;
        badge.style.cssText = `padding:5px 8px;border-radius:12px;background:#f1f5f9;color:${color};font-weight:600`;
        totals.appendChild(badge);
    });
    panel.appendChild(totals);

    if (report.cancelled){
        const notice = document.createElement("p");
        notice.textContent = "Cancelled. Some changes may already have been applied.";
        notice.style.color = "#92400e";
        panel.appendChild(notice);
    }
    if (report.error){
        const error = document.createElement("p");
        error.textContent = `Operation stopped: ${report.error}`;
        error.style.color = "#b91c1c";
        panel.appendChild(error);
    }

    const statuses = [
        ["filled","Filled"],
        ["replaced","Replaced"],
        ["skipped","Skipped"],
        ["rejected","Rejected"]
    ];
    statuses.forEach(([status,label]) => {
        const results = report.results.filter(result => result.status === status);
        if (!results.length){
            return;
        }
        const details = document.createElement("details");
        details.open = status === "rejected" || status === "skipped";
        details.style.margin = "8px 0";
        const summary = document.createElement("summary");
        summary.textContent = `${label} (${results.length})`;
        summary.style.cssText = "cursor:pointer;font-weight:600";
        details.appendChild(summary);

        const list = document.createElement("ul");
        list.style.cssText = "margin:6px 0;padding-left:22px";
        results.slice(0,100).forEach(result => {
            const item = document.createElement("li");
            const description = [result.field,result.value,result.reason]
                .filter(Boolean)
                .join(" — ");
            item.textContent = description;
            item.style.cssText = "margin:4px 0;overflow-wrap:anywhere";
            list.appendChild(item);
        });
        if (results.length > 100){
            const more = document.createElement("li");
            more.textContent = `${results.length - 100} more result(s) not shown.`;
            list.appendChild(more);
        }
        details.appendChild(list);
        panel.appendChild(details);
    });

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.textContent = "Close";
    closeButton.style.cssText = "display:block;margin:16px 0 0 auto;padding:7px 16px;border:0;border-radius:5px;background:#2563eb;color:white;cursor:pointer";
    closeButton.addEventListener("click",hideImportOverlay);
    panel.appendChild(closeButton);

    overlayElement.appendChild(panel);
    document.body.appendChild(overlayElement);
}

function updateImportProgress(current,total,statusText = "Importing Excel..."){
    updateOperationProgress(current,total,statusText);
}

function updateOperationProgress(current,total,statusText){
    const progressBar = document.getElementById("qa-import-progress");
    const progressText = document.getElementById("qa-import-progress-text");
    const statusElement = document.getElementById("qa-import-status");
    if (!progressBar ||!progressText ||!statusElement){
        return;
    }
    const parsedTotal = Number(total);
    const parsedCurrent = Number(current);
    const safeTotal = Number.isFinite(parsedTotal) && parsedTotal > 0
        ? parsedTotal
        : 1;
    const safeCurrent = Number.isFinite(parsedCurrent)
        ? Math.min(safeTotal,Math.max(0,parsedCurrent))
        : 0;
    const percentage = Math.round((safeCurrent / safeTotal) * 100);
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}% (${safeCurrent}/${safeTotal})`;
    statusElement.textContent = operationCancelled
        ? "Cancelling operation..."
        : statusText;
}

function showValidationError(fileName,report){

    const overlayElement =
        document.getElementById(
            IMPORT_OVERLAY_ID
        );

    if (!overlayElement){
        return;
    }

    const totalIssues =
        report.nameMismatches.length +
        report.typeMismatches.length +
        report.missingFields.length +
        (
            report.rowCountMismatch
                ? 1
                : 0
        );

    const detailRows = [

        ...report.nameMismatches.map(
            item => ({
                issue: "Name",
                fieldIndex:
                    item.fieldIndex,
                expected:
                    item.expectedName,
                actual:
                    item.actualName
            })
        ),

        ...report.typeMismatches.map(
            item => ({
                issue: "Type",
                fieldIndex:
                    item.fieldIndex,
                expected:
                    item.expectedType,
                actual:
                    item.actualType
            })
        ),

        ...report.missingFields.map(
            item => ({
                issue: "Missing",
                fieldIndex:
                    item.fieldIndex,
                expected:
                    item.field,
                actual:
                    "Not Found"
            })
        )

    ]
    .slice(0,10)
    .map(item => `
        <tr>
            <td>${item.fieldIndex}</td>
            <td>${item.issue}</td>
            <td>${item.expected}</td>
            <td>${item.actual}</td>
        </tr>
    `)
    .join("");

    overlayElement.innerHTML = `
        <div style="
            background:white;
            padding:24px 32px;
            border-radius:8px;
            max-width:900px;
            max-height:80vh;
            overflow:auto;
            box-shadow:0 4px 12px rgba(0,0,0,.3);
        ">

            <div style="
                color:#d32f2f;
                font-size:20px;
                font-weight:bold;
                margin-bottom:16px;
            ">
                ⚠ Structure Validation Failed
            </div>

            <div style="margin-bottom:12px;">
                <b>File:</b><br>
                ${fileName}
            </div>

            <div style="
                display:grid;
                grid-template-columns:repeat(2,1fr);
                gap:12px;
                margin-bottom:20px;
            ">

                <div>
                    <b>Excel Fields</b><br>
                    ${report.excelFields}
                </div>

                <div>
                    <b>Form Fields</b><br>
                    ${report.formFields}
                </div>

                <div>
                    <b>Name Mismatches</b><br>
                    ${report.nameMismatches.length}
                </div>

                <div>
                    <b>Type Mismatches</b><br>
                    ${report.typeMismatches.length}
                </div>

                <div>
                    <b>Missing Fields</b><br>
                    ${report.missingFields.length}
                </div>

                <div>
                    <b>Total Issues</b><br>
                    ${totalIssues}
                </div>

            </div>

            ${
                report.rowCountMismatch
                ? `
                    <div style="
                        margin-bottom:16px;
                        padding:12px;
                        background:#fff3cd;
                        border:1px solid #ffe69c;
                        border-radius:4px;
                    ">
                        <b>Row Count Mismatch</b><br>

                        Excel: ${report.excelFields}<br>
                        Form: ${report.formFields}
                    </div>
                `
                : ""
            }

            ${
                detailRows
                ? `
                    <div style="margin-top:20px;">

                        <div style="
                            font-weight:bold;
                            margin-bottom:10px;
                        ">
                            First 10 Issues
                        </div>

                        <table style="
                            width:100%;
                            border-collapse:collapse;
                            font-size:13px;
                        ">
                            <thead>
                                <tr style="
                                    background:#f5f5f5;
                                ">
                                    <th style="padding:8px;border:1px solid #ddd;">#</th>
                                    <th style="padding:8px;border:1px solid #ddd;">Issue</th>
                                    <th style="padding:8px;border:1px solid #ddd;">Expected</th>
                                    <th style="padding:8px;border:1px solid #ddd;">Actual</th>
                                </tr>
                            </thead>

                            <tbody>
                                ${detailRows}
                            </tbody>
                        </table>

                    </div>
                `
                : ""
            }

            <div style="
                margin-top:20px;
                color:#444;
                line-height:1.6;
            ">
                The Excel template appears to be incompatible with the current APWMS form structure.
                <br><br>
                Please export a fresh template and re-enter the data before importing again.
            </div>

            <div style="
                margin-top:20px;
                text-align:right;
            ">
                <button
                    id="qa-validation-close"
                    style="
                        padding:8px 16px;
                        border:none;
                        border-radius:4px;
                        background:#1976d2;
                        color:white;
                        cursor:pointer;
                    "
                >
                    OK
                </button>
            </div>

        </div>
    `;

    document
        .getElementById(
            "qa-validation-close"
        )
        ?.addEventListener(
            "click",
            hideImportOverlay
        );
}