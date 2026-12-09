function getIndexedFields(){
    return [...document.querySelectorAll('input, textarea, select, [contenteditable="true"]')]
}

function isFieldDisabled(fieldElement){
    if (!fieldElement){
        return false;
    }
    return fieldElement.disabled ||
        fieldElement.getAttribute("aria-disabled") === "true" ||
        Boolean(fieldElement.closest(
            ".ant-input-disabled, .ant-select-disabled, .ant-checkbox-wrapper-disabled, .ant-checkbox-disabled, .ant-radio-wrapper-disabled, .ant-radio-disabled"
        ));
}

function isSkippedImportRow(importRow){
    return String(importRow?.[EXPORT_COLUMNS.TYPE] || "").trim().toLowerCase() === SKIP_FIELD_MARKER.toLowerCase() &&
        String(importRow?.[EXPORT_COLUMNS.INPUT_TYPE] || "").trim().toLowerCase() === SKIP_FIELD_MARKER.toLowerCase();
}

function extractElementData(fieldElement){
    const elementData  = {};
    for (const key in fieldElement){
        try{
            const value = fieldElement[key];
            if (value === null || value === undefined ){
                continue;
            }

            if (typeof value === "string" && value.trim() === ""){
                continue;
            }

            if (Array.isArray(value) && value.length === 0){
                continue;
            }

            if (
                typeof value === "string" ||
                typeof value === "number" ||
                typeof value === "boolean"
            ){
                elementData[key] = value;
            }
        }catch{
            //
        }
    }
    elementData.outerHTML = fieldElement.outerHTML;
    return elementData;
}