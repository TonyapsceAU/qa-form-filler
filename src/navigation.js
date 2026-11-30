function getAllPages(navigationInfo){
    console.groupCollapsed("[NAVIGATION]","getAllPages");
    const pages = [];
    if(DEBUG.NAVIGATION){console.log("navigationInfo:",navigationInfo);}
    if(navigationInfo.type==="structured"){
        navigationInfo.navigation
            .querySelectorAll("button")
            .forEach(button => {
                const container =button.closest('div[style*="flex-direction: column"]');
                if (!container){
                    return;
                }
                const partElement =
                    [...container.querySelectorAll("*")]
                        .find(element =>/^Part\s+/i.test(element.textContent.trim()));
                if (!partElement){
                    return;
                }
                pages.push({
                    part:partElement.textContent.trim(),
                    title:button.textContent.trim(),
                    button
                });
        });
    }else if (navigationInfo.type === "section"){
        const container = document.querySelectorAll('div[style*="justify-content: space-between"]');
        if(DEBUG.NAVIGATION){console.log("container:",container);}
        container.forEach(item => {
            const titleElement = item.firstElementChild?.querySelector("div");
            const button = item.querySelector("button");
            const part = titleElement?.textContent.trim();
            if (!part || !button){
                return;
            }
            pages.push({
                part,
                title: button.textContent.trim(),
                button
            });
        });
    }
    console.log("Pages:",pages.map(page =>`${page.part} ${page.title}`));
    console.groupEnd();
    return pages;
}

function getNavigationInfo(){
    const navigation = document.querySelector('nav[aria-label="Form navigation"]');
    if (navigation){
        console.log("[NAVIGATION]","Found structured navigation");
        return ({type:"structured",navigation});
    }

    const buttons = [...document.querySelectorAll("button")].filter(button =>button.textContent.trim());
    if (buttons.length === 0){
        return;
    }
    console.log("[NAVIGATION]","Found section navigation");
    return ({type:"section",buttons:buttons});
}

async function waitForMenuRender(){
    return new Promise(resolve => {
        const interval = setInterval(() => {
            if (isOperationCancelled()){
                clearInterval(interval);
                resolve(false);
                return;
            }
            console.log("[NAVIGATION]","Waiting...");
            const navigationInfo = getNavigationInfo();
            let found = false;
            if (navigationInfo?.type ==="structured"){
                found = true;
            }
            if (navigationInfo?.type ==="section" && navigationInfo.buttons.length){
                found = true;
            }
            if (!found){
                return;
            }
            clearInterval(interval);
            console.log("[NAVIGATION]","Ready");
            resolve(true);
        },500);
    });
}

async function openPage(title){
    const menuReady = await waitForMenuRender();
    if (!menuReady || isOperationCancelled()){
        return false;
    }
    const pages = getAllPages(getNavigationInfo());
    console.log("[PAGES]",pages);
    const page = pages.find(page =>page.title === title);
    if (!page){
        console.warn("[NAVIGATION]","Page Not Found:",title);
        return false;
    }
    console.log("[NAVIGATION]","Opening:",page.part,page.title);
    page.button.click();
    return true;
}

function findNextButton(){
    const nextButton =
        [...document.querySelectorAll("button")]
            .find(button =>button.textContent.trim() ==="Next");
    if (!nextButton){
        console.warn("[NAVIGATION]","Next Button Not Found");
        return null;
    }
    return nextButton;
}

async function clickNextPage(){
    const nextButton = findNextButton();
    if (!nextButton){
        return false;
    }
    console.log("[NAVIGATION]","Click Next");
    nextButton.click();
    return await waitForPageRender();
}

async function waitForPageRender(){
    const startTime = Date.now();
    while (Date.now() - startTime < 1000){
        if (isOperationCancelled()){
            return false;
        }
        await new Promise(resolve => setTimeout(resolve,100));
    }
    console.log("[NAVIGATION]","Render Complete");
    return !isOperationCancelled();
}

function findMenuButton(){
    const menuButton = 
        [...document.querySelectorAll("button")]
            .find(button =>button.textContent.trim() ==="Menu");
    if (!menuButton){
        console.warn("[NAVIGATION]","Menu Button Not Found");
        return null;
    }
    console.log("[NAVIGATION]","Menu Button Found");
    return menuButton;
}

async function clickMenuButton(){
    const menuButton = findMenuButton();
    if (!menuButton){
        return false;
    }
    console.log("[NAVIGATION]","Opening Menu");
    menuButton.click();
    return await waitForMenuRender();
}

async function confirmPageChange(){
    //conferm change
    const saveButton = [...document.querySelectorAll("button")]
        .find(button => button.textContent.trim() === "Save and continue");
    if (!saveButton){
        return;
    }
    saveButton.click();
    //conferm save
    const startTime = Date.now();
    while(Date.now() - startTime < 10000){
        if (isOperationCancelled()){
            return false;
        }
        const okButton = [...document.querySelectorAll("button")]
            .find(button => button.textContent.trim() === "OK");
        if (okButton){
            okButton.click();
            return true;
        }
        await new Promise(resolve => setTimeout(resolve,500));
    }
    return !isOperationCancelled();
}