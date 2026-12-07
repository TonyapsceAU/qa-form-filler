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
            const pageContent = item.firstElementChild;
            const titleElement = pageContent?.querySelector("div");
            const button = pageContent?.querySelector("button");
            const part = titleElement?.textContent.trim();
            const metadata = item.lastElementChild?.textContent.trim();
            if (!part || !button || !metadata?.startsWith("Last updated:")){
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
    const isMenuReady = () => {
        const navigationInfo = getNavigationInfo();
        return navigationInfo?.type === "structured" ||
            (navigationInfo?.type === "section" && navigationInfo.buttons.length > 0);
    };
    if (isOperationCancelled()){
        return false;
    }
    if (isMenuReady()){
        return true;
    }

    return new Promise(resolve => {
        const interval = setInterval(() => {
            if (isOperationCancelled()){
                clearInterval(interval);
                resolve(false);
                return;
            }
            if (isMenuReady()){
                clearInterval(interval);
                console.log("[NAVIGATION]","Ready");
                resolve(true);
            }
        },100);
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
    return await waitForPageRender(() => page.button.click());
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
    return await waitForPageRender(() => nextButton.click());
}

async function waitForPageRender(trigger){
    if (isOperationCancelled()){
        return false;
    }

    return new Promise(resolve => {
        let settled = false;
        let quietTimer;
        const observer = new MutationObserver(() => {
            clearTimeout(quietTimer);
            quietTimer = setTimeout(() => finish(true),250);
        });
        const timeout = setTimeout(() => finish(true),1000);
        const cancellationInterval = setInterval(() => {
            if (isOperationCancelled()){
                finish(false);
            }
        },50);
        const finish = ready => {
            if (settled){
                return;
            }
            settled = true;
            observer.disconnect();
            clearTimeout(quietTimer);
            clearTimeout(timeout);
            clearInterval(cancellationInterval);
            if (ready){
                console.log("[NAVIGATION]","Render Complete");
            }
            resolve(ready && !isOperationCancelled());
        };

        observer.observe(document.body,{
            childList:true,
            subtree:true,
            characterData:true,
            attributes:true
        });
        try{
            trigger?.();
        }catch(error){
            finish(false);
            throw error;
        }
    });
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
            return await waitForPageRender(() => okButton.click());
        }
        await new Promise(resolve => setTimeout(resolve,500));
    }
    return !isOperationCancelled();
}