# Changelog

All notable changes to this project will be documented in this file.

# Changelog

## v2.0.18 - fix fill bug

## v2.0.17 - Skip disabled fields

### Improved

- Mark disabled form controls as `Skip` in both exported type columns and skip those rows during import filling and structure validation.

## v2.0.16 - fix missed fill input

fix miised fill cause by too short delay after each fill.

## v2.0.15 - fix getallpage
improve section-navigation filter to only allow page button

## v2.0.14 - speed up filling process
Make searchable-select waits responsive in fillSearchableAntSelect

## v2.0.13 - speed up filling process
Avoid querying all form fields for every imported row with getIndexedFields

## v2.0.12 - Cancel long-running operations

### Improved

- Add a Cancel control to the page progress overlay for fill and export operations.
- Stop between safe processing steps and report that partial form changes may remain after cancellation.

## v2.0.11 - Prevent overlapping popup operations

### Fixed

- Disable all popup buttons and ignore further operations while an action is running, preventing form fills and exports from overlapping.

## v2.0.10 - Prevent duplicate popup actions

### Improved

- Disable action buttons while their async operation is running, then restore them even if it fails.

## v2.0.9 - Compact popup controls

### Improved

- Reduce popup width, padding, button labels, and section spacing for a more compact layout.

## v2.0.8 - Prioritize export and import actions

### Improved

- Place export and import controls in the primary popup action row, with scan and highlight tools in a separate horizontal row.
- Highlight the active saved test case after loading it or importing it.

## v2.0.7 - Include Annex section pages

### Fixed

- Detect section menu entries by their displayed heading instead of requiring a "Part" prefix, so Annex pages are included in navigation.

## v2.0.6 - Clean

## v2.0.5 - Export custom-upload filenames

### Fixed

- Read uploaded filenames from custom file-upload widgets when their native file input no longer contains the selected file.

## v2.0.4 - Commit Ant Select fields by role

### Fixed

- Detect searchable Ant Select inputs by their class and combobox role, including form-specific input IDs.
- Wait until the selected item displays the requested value before filling the next field.

## v2.0.3 - Confirm duplicate file replacement

### Improved

- Ask before replacing an existing test case or support file with the same filename.
- Preserve the existing file when replacement is declined, and account for replaced support-file storage when checking available space.

## v2.0.2 - Handle disconnected page actions

### Improved

- Show a refresh-page prompt when popup actions cannot reach the page content script, instead of leaving an unhandled connection error.

## v2.0.1 - Show repeat operation progress

### Improved

- Report row-by-row progress and the active repeat group while expanding or removing repeated rows.
- Wait for repeat counts to update after row removal so progress reflects completed changes.

## v2.0.0 - Commit searchable select options

### Fixed

- Select each searchable autocomplete option from its own dropdown and wait for the selection to commit before filling the next field.

## v1.9.23 - Fix Repeating Row f & g filling

### FIXED

- File Upload Bridge asynchronous, and filling continues before React finishes re-rendering.

### Fixed

- Map repeated-list fields by their position within the requested row so unnamed textareas such as Title and Nature fill correctly on every row.

## v1.9.22 - Fix Repeating Row Expantion

### Fixed

- Identify JRSC repeated groups by their stable list path rather than changing character-count labels.
- Resolve repeated-row values by repeat group, row index, and field order after rows expand.

## v1.9.21 - Improved overlays

### Improved

- Show progress overlays while navigating form pages and exporting workbooks.
- Keep waiting for form navigation to render when it takes longer than the first polling interval.

---

## v1.9.20 - New Repeating Row Support

### Improved

#### Repeat Sections

- Detect repeat metadata for nested indexed fields in New form page.
- Locate repeat controls for rows so imported workbooks can expand the correct number of rows.
- Wait for repeat counts to update after adding rows and retry groups that become available after other groups expand.
- Fill Quill rich-text editors with imported values while preserving the editor's internal state.

### Fixed

- Correctly import values into SRFS P4 Table 1(b) rich-text fields after repeat rows are expanded.

## v1.9.19 - Improved Repeat Group Handling

### Improved

#### Repeat Sections

- Distinguish repeat groups by section so groups with the same subgroup label are handled independently.
- Identify separate repeat lists by their form field name, even when they share the same section and subgroup label.
- Restart repeat indexes for each list so each repeated group is indexed independently.
- Use repeat-list identity when locating fields and add/remove controls during import.
- Ignore invalid, zero, and negative repeat indexes when determining how many rows to create.

### Fixed

- Prevent repeat-row counts and cleanup from combining separate lists with matching labels.
- Improve repeat field matching when imported field indexes no longer point to the correct list.
- Detect repeat metadata and add/remove controls for nested indexed fields such as SRFS P4 Table 1(b).
- Fill Quill rich-text editors using an editor input command so imported values update the editor state.

## v1.9.18 - Improved Export and Repeat Field Handling

### Improved

#### Excel Export

- Include native select controls in form field scanning and export.
- Export selected values from native single-select and multi-select controls.
- Export selected values from custom Ant Design multi-select controls.
- Add an **Input Type** column to identify the control type of each exported field.
- Export selected file names instead of browser-generated fake paths.
- Handle page confirmation when navigating between sections during multi-page export.

#### Repeat Sections

- Combine standard field-name and keyword-row repeat detection in `getKeywordRepeatInfo()`.
- Support both form field elements and exported field data when detecting repeat groups and indexes.

### Fixed

- Preserve field indexes between export and fill when forms contain native select controls.
- Avoid exporting stale or duplicated page data when moving between pages requires confirmation.
- Support filling native multi-select controls from newline-separated exported values.
- Clarify file upload export behavior in the user manual.

## v1.9.17 - Extended Repeat Group Compatibility

update findRemoveButton() and findAddButton() to support new form

---

## v1.9.16 - Extended Fill Compatibility

support Readonly Select

---

## v1.9.15 - Extended Fill Compatibility

support Searchable Select

---

## v1.9.14 - 

refector functions relate to export , import and storage for muly page filling

---

## v1.9.13 - Extended New Form Compatibility

### Added

#### New Form Support

- Added support for newer APWMS form structures.
- Added support for updated repeat section layouts.
- Added support for new repeat group detection methods.
- Added support for additional Ant Design form controls.
- Added support for Ant Design autocomplete-based select inputs.

#### Repeat Sections

- Added repeat section detection for newer APWMS forms.
- Added support for repeat sections using icon-based add/remove controls.
- Added support for dynamic repeat row indexing in newer forms.
- Added support for exporting repeat metadata from updated form layouts.

---

### Improved

#### Export Workflow

- Improved export compatibility with newer APWMS forms.
- Improved repeat group identification.
- Improved repeat index generation.
- Improved export accuracy for dynamic form sections.
- Improved export coverage for newer APWMS controls.

#### Field Detection

- Improved group label extraction.
- Improved handling of alternative form layouts.
- Improved compatibility with updated APWMS page structures.
- Improved support for React and Ant Design components.

#### APWMS Compatibility

- Improved support for APWMS v60 and newer form implementations.
- Improved support for modernized repeat section controls.
- Improved handling of updated field rendering behavior.

---

### Fixed

#### Repeat Section Export

- Fixed repeat group information not being exported in newer forms.
- Fixed repeat metadata missing from exported worksheets.
- Fixed repeat section detection failures caused by updated APWMS layouts.

#### Data Export

- Fixed empty exports for certain Ant Design select controls.
- Fixed value extraction issues for autocomplete-based selection fields.
- Improved extraction of selected values from dynamically rendered controls.

---

## v1.9.12 - New Form Repeat Group Support

### Added

#### Repeat Section Support

- Added repeat group detection for new APWMS form structures.
- Added support for exporting repeat section metadata from newly introduced form layouts.
- Added repeat index generation for dynamically repeated rows.
- Added compatibility with Ant Design based repeat section controls.

---

### Improved

#### Export Workflow

- Improved repeat group detection during export.
- Improved repeat index generation for repeated form records.
- Improved export accuracy for dynamic form sections.
- Improved support for exporting repeatable APWMS form content.

#### APWMS Compatibility

- Improved compatibility with newer APWMS form implementations.
- Improved support for forms using updated repeat section layouts.
- Improved handling of dynamically generated repeat controls.

---

### Fixed

#### Repeat Sections

- Fixed repeat groups not being detected in newer APWMS forms.
- Fixed repeat group information being exported as empty values.
- Fixed repeat index information missing from exported worksheets.
- Fixed repeat section export compatibility issues introduced by updated APWMS UI structures.

#### Excel Export

- Fixed incomplete repeat section metadata in exported templates.
- Improved preservation of repeat section information required for future imports and form expansion workflows.

---

## v1.9.11 - Ant Design Select Export Support

### Added

#### Select Field Support
Added support for exporting values from Ant Design Select controls.
Added detection of .ant-select components during form data extraction.
Added extraction of selected option text from Ant Design dropdown fields.
Added support for exporting combobox-based APWMS fields.

---

## v1.9.10 - Split Fill Workflows

### Added

#### Fill Options

- Added **Fill Current Page** action.
- Added **Fill All Pages** action.
- Added dedicated workflow for single-page form filling.
- Added dedicated workflow for multi-page form filling.

#### Multi-Page Filling

- Added page-aware filling workflow.
- Added integration with Navigation Engine.
- Added support for processing multiple form pages.
- Added infrastructure for automatic page progression.

---

### Improved

#### User Experience

- Improved clarity of fill operations.
- Improved control over filling scope.
- Reduced accidental full-form fills.
- Simplified testing of individual form pages.

#### Form Filling

- Preserved original behavior through Fill Current Page.
- Improved preparation for complete multi-page automation.
- Improved flexibility when working with APWMS forms.

---

### Refactored

#### Fill Architecture

- Separated single-page and multi-page filling workflows.
- Decoupled current-page filling from navigation-dependent operations.
- Improved maintainability of form-filling logic.
- Improved foundation for page-aware Excel imports.

---

## v1.9.9 - Import Validation Report

### Added

#### Import Validation

- Added validation summary reporting.
- Added row count mismatch detection.
- Added field name mismatch detection.
- Added field type mismatch detection.
- Added missing field detection.
- Added validation issue aggregation.

#### Validation UI

- Added detailed validation report overlay.
- Added validation summary statistics.
- Added validation issue preview table.
- Added display of the first detected validation issues.
- Added file information to validation reports.

---

### Improved

#### Import Workflow

- Improved visibility of form structure changes.
- Improved troubleshooting when imported templates become outdated.
- Improved diagnostics after APWMS form updates.
- Improved identification of affected fields.

#### User Experience

- Replaced simple mismatch count reporting with structured validation reports.
- Added actionable validation information.
- Improved guidance for template regeneration.

---

### Fixed

#### Validation Diagnostics

- Fixed limited visibility of structure validation failures.
- Fixed inability to identify which fields caused validation failures.
- Improved reporting of import compatibility issues.

---

## v1.9.8 - Split Export Workflows

### Added

#### Export Options

- Added **Export Current Page** action.
- Added **Export All Pages** action.
- Added dedicated workflow for page-level exports.
- Added dedicated workflow for full-form exports.

#### Multi-Page Export

- Added workbook generation for complete forms.
- Added worksheet-per-page export structure.
- Added support for exporting all discovered form pages into a single workbook.

---

### Improved

#### User Experience

- Improved export workflow clarity.
- Improved distinction between single-page and full-form exports.
- Reduced accidental full-form exports.
- Improved user control over export scope.

#### Export Workflow

- Preserved original export behavior through Export Current Page.
- Improved accessibility of multi-page export functionality.
- Improved export flexibility for testing and data preparation workflows.

---

### Refactored

#### Export Architecture

- Separated single-page export and multi-page export workflows.
- Improved maintainability of export-related features.
- Improved foundation for future page-aware import workflows.

---

## v1.9.7 - Multi-Page Form Export

### Added

#### Multi-Page Export

- Added Export All Pages workflow.
- Added automatic return-to-menu navigation.
- Added page discovery before export.
- Added workbook generation for complete forms.
- Added support for exporting multiple form pages into a single Excel workbook.
- Added page-aware export processing.

#### Excel Export

- Added one worksheet per form page.
- Added automatic worksheet generation for discovered pages.
- Added worksheet appending workflow during export.
- Added workbook download for multi-page exports.

#### Navigation Integration

- Added export integration with Navigation Engine.
- Added menu navigation support during export.
- Added page-by-page export workflow.
- Added automatic page rendering synchronization during export.

---

### Improved

#### Export Workflow

- Improved support for large multi-page APWMS forms.
- Improved export coverage across complete applications.
- Improved structure of exported Excel workbooks.
- Improved preparation for future multi-page imports.

#### Navigation Engine

- Improved integration between export and navigation workflows.
- Improved support for sequential page processing.
- Improved page traversal during export operations.

---

### Fixed

#### Form Filling

- Fixed form filling stopping after the first page.
- Improved multi-page navigation reliability during filling operations.

#### Extension Stability

- Fixed message channel disconnects during form filling.
- Improved handling of long-running navigation and form operations.

---

## v1.9.6 - Non-Editable Field Detection

### Added

#### Field Validation

- Added `isEditableField()`.
- Added detection of disabled form fields.
- Added detection of read-only form fields.
- Added automatic skipping of non-editable inputs during form filling.

#### Diagnostics

- Added logging for skipped non-editable fields.
- Added visibility into field validation decisions during form filling.

---

### Improved

#### Form Filling

- Improved compatibility with APWMS system-managed fields.
- Improved handling of auto-generated form values.
- Prevented unnecessary writes to disabled inputs.
- Reduced filling errors caused by non-editable controls.
- Improved reliability of automatic form completion.

#### APWMS Compatibility

- Improved support for calculated fields.
- Improved support for system-generated code fields.
- Improved support for disabled textareas and inputs.
- Improved behavior on forms containing protected fields.

---

### Fixed

#### Field Processing

- Fixed attempts to populate disabled inputs.
- Fixed attempts to populate read-only fields.
- Fixed unnecessary processing of system-controlled form fields.

---

## v1.9.5 - Navigation Diagnostics & Stability Improvements

### Fixed

#### Navigation Engine

- Fixed navigation readiness detection.
- Fixed structured navigation handling.
- Fixed navigation state validation during form filling.
- Fixed issues causing navigation workflows to become stuck.
- Fixed navigation-related issues discovered during testing.

---

### Added

#### Navigation Diagnostics

- Added step-by-step navigation debugging logs.
- Added navigation information diagnostics.
- Added page discovery diagnostics.
- Added navigation readiness logging.
- Added navigation troubleshooting visibility.

---

### Improved

#### Navigation Engine

- Improved navigation stability during form filling.
- Improved reliability of page discovery workflows.
- Improved navigation debugging capabilities.
- Improved support for investigating navigation issues across different APWMS forms.

#### Developer Experience

- Improved navigation logging structure.
- Improved visibility of navigation execution flow.
- Simplified troubleshooting of navigation-related issues.

---

### Foundation Work

- Prepared Navigation Engine for Export All Pages.
- Improved infrastructure for page-aware Excel exports.
- Improved readiness for future multi-page automation features.

---

## v1.9.4 - Navigation Engine Refactoring

### Improved

#### Navigation Engine

- Improved navigation discovery workflow.
- Improved support for multiple APWMS navigation structures.
- Improved page discovery architecture.
- Improved separation between navigation detection and page extraction.
- Improved navigation debugging and diagnostics.

#### Compatibility

- Improved handling of different APWMS form layouts.
- Reduced dependence on a single navigation implementation.
- Improved resilience against navigation structure variations.

---

### Refactored

#### Navigation Architecture

- Added `getNavigationInfo()`.
- Refactored `waitForMenuRender()` to focus on navigation readiness detection.
- Moved page filtering logic into `getAllPages()`.
- Separated navigation detection from page discovery responsibilities.
- Simplified future support for additional navigation structures.

#### Code Organization

- Improved navigation module maintainability.
- Reduced coupling between navigation-related functions.
- Improved extensibility for future page navigation features.

---

### Foundation Work

- Prepared infrastructure for Export All Pages.
- Prepared infrastructure for page-aware Excel exports.
- Prepared infrastructure for workbook-per-form exports.
- Prepared infrastructure for future multi-page form automation.

---

## v1.9.3 - Next Page Navigation

### Added

#### Navigation Engine

- Added Next Page navigation support.
- Added automatic Next button discovery.
- Added automatic page transition handling.
- Added page render synchronization workflow.
- Added navigation logging for page transitions.

#### Navigation APIs

- Added `findNextButton()`.
- Added `clickNextPage()`.

---

### Improved

#### Navigation Engine

- Extended Navigation Engine capabilities beyond menu-based navigation.
- Improved support for sequential page traversal.
- Improved preparation for multi-page workflows.
- Improved navigation reliability during form automation.

#### Form Filling

- Prepared infrastructure for automatic page progression.
- Improved foundation for future multi-page form filling.
- Improved groundwork for automatic page sequencing.

---

### Refactored

#### Navigation Workflow

- Separated page opening and page progression workflows.
- Improved navigation code organization.
- Improved maintainability of navigation-related features.

---

### Foundation Work

- Prepared support for Export All Pages.
- Prepared support for Fill All Pages.
- Prepared support for automatic page sequencing.
- Expanded Multi-Page Form Automation infrastructure.

---

## v1.9.2 - Multi-Structure Navigation Support

### Added

#### Navigation Compatibility

- Added support for multiple APWMS navigation structures.
- Added navigation structure detection.
- Added support for navigation discovery across different form layouts.
- Added support for page discovery using alternative navigation implementations.

#### Navigation Diagnostics

- Added additional navigation logging.
- Added navigation structure detection logs.
- Improved troubleshooting information during page discovery.

---

### Improved

#### Navigation Engine

- Improved navigation discovery reliability.
- Improved page detection across APWMS forms.
- Improved compatibility with different navigation layouts.
- Reduced dependence on a single navigation container structure.
- Improved resilience against APWMS UI implementation differences.

#### Form Filling

- Improved navigation initialization during form filling.
- Improved preparation for future page-aware filling workflows.
- Improved groundwork for automatic page switching.

---

### Refactored

#### Navigation Architecture

- Refactored navigation discovery workflow.
- Simplified support for additional navigation structures.
- Improved extensibility of navigation-related functions.
- Improved separation between navigation discovery and page processing.

---

### Foundation Work

- Expanded Navigation Engine compatibility coverage.
- Prepared support for automatic page sequencing.
- Prepared support for Next-page navigation workflows.
- Prepared support for future multi-page export and import functionality.

---

### Improved

#### Form Filling

- Added Navigation initialization during form filling.
- Improved architecture for future multi-page form support.
- Improved separation between navigation and form-filling logic.

#### Compatibility

- Added support for multiple APWMS navigation structures.
- Improved resilience against APWMS UI variations.
- Reduced dependence on a single navigation implementation.

---

### Refactored

#### Navigation Architecture

- Centralized navigation logic.
- Added reusable navigation functions.
- Improved extensibility for future page automation features.

---

### Foundation Work

- Established infrastructure for multi-page form automation.
- Prepared support for page-aware exports.
- Prepared support for page-aware imports.
- Prepared support for automatic page switching.
- Prepared support for full-form automation across multiple pages.

---

## v1.9.1 - User Manual & Documentation

### Added

#### User Manual

- Added USER_MANUAL.md.
- Added installation guide.
- Added data sheet creation guide.
- Added support document workflow guide.
- Added file import guide.
- Added form filling guide.
- Added troubleshooting and developer tools guide.
- Added recommended usage workflow.

---

### Improved

#### Documentation

- Improved project documentation structure.
- Added documentation link to README.
- Improved onboarding experience for new users.
- Improved explanations for Support File workflows.
- Improved guidance for document upload features.

---

### Documentation Coverage

The User Manual now covers:

- Installation
- Creating Data Sheets
- Document Upload Fields
- Importing Files
- Support File Management
- Filling Forms
- Scan Form
- Highlight Mode
- Troubleshooting

---

## v1.9.0 - Multi-Page Form Automation Foundation

### Added

#### Navigation Engine

- Added Form Navigation detection.
- Added Navigation discovery workflow.
- Added support for locating form navigation containers.
- Added support for retrieving available form pages.
- Added page metadata extraction:
  - Part Name
  - Page Title
  - Navigation Button
- Added page opening by page title.
- Added Navigation logging.

#### Navigation APIs

- Added `waitForMenuRender()`.
- Added `getAllPages()`.
- Added `openPage(title)`.
- Added `menuNavigation()`.

---

### Improved

#### Form Filling

- Added Navigation initialization before form filling.
- Prepared Fill Form workflow for future multi-page form support.
- Improved separation between navigation and field-filling logic.
- Improved architecture for future page-aware imports.

#### Logging

- Added `[NAVIGATION]` logging category.
- Improved navigation diagnostics.
- Improved debugging visibility for page discovery and page opening actions.

---

### Refactored

#### Navigation Architecture

- Centralized navigation discovery logic.
- Extracted navigation waiting logic into reusable functions.
- Simplified future implementation of:
  - Export All Pages
  - Fill All Pages
  - Page-aware Excel Imports
  - Automatic Page Switching

---

### Foundation Work

- Established Multi-Page Form Automation architecture.
- Established Navigation Engine for APWMS forms.
- Prepared infrastructure for page-aware Excel exports.
- Prepared infrastructure for automatic cross-page form filling.
- Prepared infrastructure for page sequencing and navigation workflows.

---

## v1.8.0 - Workflow & User Experience Improvements

### Added

#### Support File Management

- Added Support File Preview functionality.
- Support files can now be opened directly in a browser tab without downloading.
- Added quick preview access from the Support Files list.
- Added popup console logging for Support File operations:
  - Import
  - Preview
  - Delete
  - Retrieval

#### Popup Logging

- Added popup-side logging for Test Case operations.
- Added popup-side logging for Support File operations.
- Added storage operation logging to improve troubleshooting and diagnostics.
- Standardized popup log message format.

---

### Improved

#### User Experience

- Improved Support File workflow by replacing the **Load** button with **Preview**.
- Reduced unnecessary user actions during support file management.
- Simplified document verification before form filling.
- Improved overall popup usability and workflow consistency.

#### Import Workflow

- Removed Excel-only file picker restrictions.
- Import dialog now supports selecting all file types directly.
- Reduced user interaction required when importing support documents.
- Improved mixed file import experience for Excel and support files.

#### Form Filling

- Optimized file upload handling during form filling.
- Improved support file lookup performance.
- Improved support file reconstruction workflow.
- Improved upload reliability for APWMS file upload fields.
- Reduced unnecessary processing during file upload operations.

---

### Refactored

#### Support File Workflow

- Simplified Support File management workflow.
- Removed obsolete manual support file loading workflow.
- Refactored support file actions around:
  - Preview
  - Reuse
  - Automatic Upload

#### Logging

- Centralized popup logging structure.
- Improved readability of popup console messages.
- Improved troubleshooting support for future feature development.

---

### Fixed

#### Import Experience

- Fixed file picker defaulting to Excel-only file filters.
- Fixed additional user steps required to locate support documents.

#### File Upload

- Improved support file handling during automatic uploads.
- Improved reliability of support file processing during form filling.
- Fixed several edge cases discovered while testing automatic document uploads.

---

## v1.7.1 - Preview Document

### Improved

#### Support File Management

- Replaced Support File "Load" button with "Preview".
- Support files can now be opened directly in a browser tab.
- Simplified support file workflow now that automatic document upload is supported.

---

## v1.7.0 - Automatic Document Upload

### Added

#### Automatic Document Upload

- Added automatic APWMS file upload support.
- Added Excel-driven document attachment workflow.
- Added support for populating APWMS file upload fields using imported support files.
- Added React upload bridge for APWMS file upload components.
- Added support for reconstructing and uploading stored support files.
- Added automatic document upload during form filling.

#### Support File Storage

- Added binary file buffer persistence.
- Added support for restoring original file content from storage.
- Added file reconstruction using stored binary data.
- Added support for reusing uploaded support documents across test cases.

---

### Improved

#### Form Filling

- Extended Fill Form workflow to support file upload fields.
- Improved compatibility with APWMS React-based upload controls.
- Improved support file lookup during form filling.
- Improved automatic attachment handling within imported test cases.

#### Support File Management

- Improved support file persistence reliability.
- Improved support file reconstruction process.
- Improved file import workflow for non-Excel documents.
- Improved upload debugging and diagnostic logging.

---

### Fixed

#### File Upload

- Fixed support files being reconstructed as empty files.
- Fixed binary file content not being saved to Chrome Storage.
- Fixed uploaded files losing content during storage and retrieval.
- Fixed support file reconstruction creating files with `size = 0`.
- Fixed APWMS upload failures caused by missing file content.
- Fixed support file retrieval from local storage.

#### APWMS Compatibility

- Fixed integration with APWMS React file upload controls.
- Fixed file upload workflow for React-managed inputs.
- Fixed automatic attachment submission to APWMS upload endpoints.

---

### Technical Changes

- Added Page Bridge architecture for React upload handling.
- Added Content Script ↔ Page Context communication for file uploads.
- Added support for passing binary file data across execution contexts.
- Refactored upload workflow to support APWMS React upload components.
- Refactored support file storage to preserve complete file contents.

---

## v1.6.1 

### Added

#### Support File Management

- Added support for importing non-Excel files.
- Added support file storage using Chrome Storage.
- Added support file listing in popup.
- Added support file deletion.
- Added file reconstruction from stored buffers.
- Added foundation for future automatic file upload support.

---

## v1.6.0 - Support File Management

### Added

#### Support File Management

- Added support for importing non-Excel files.
- Added support file storage using Chrome Storage.
- Added support file listing in popup.
- Added file reconstruction from stored buffers.
- Added foundation for future automatic file upload support.

#### Import Workflow

- Import button now supports:
  - Excel test cases
  - PDF files
  - Supporting documents
- Added support file counters in import summary.
- Added mixed file import workflow.

### Improved

#### Popup UI

- Added Support Files section.
- Improved import information display.
- Improved popup readability and layout.
- Improved visibility of imported resources.

#### Code Organization

- Extracted Import Info rendering logic.
- Extracted Scan Result rendering logic.
- Added shared active tab lookup helper.
- Moved popup inline styles into CSS classes.
- Improved popup code consistency and maintainability.

### Refactored

- Simplified popup rendering workflow.
- Reduced duplicated rendering code.
- Reduced duplicated tab lookup logic.
- Improved separation between UI rendering and event handling.

### Foundation Work

- Established Support File Repository architecture.
- Prepared infrastructure for future Excel-driven file uploads.
- Prepared infrastructure for automatic file attachment support.

---

## v1.5.0 - Multi Test Case Support

### Added

#### Test Case Management

- Added persistent test case storage using Chrome Storage.
- Added saved test case list in popup.
- Added Load button for loading saved test cases.
- Added Delete button for removing saved test cases.
- Added support for managing multiple saved test cases.
- Added loaded test case information display.

#### Multi File Import

- Added support for importing multiple Excel files simultaneously.
- Automatically creates and stores test cases from imported files.
- Refreshes test case list automatically after import.

#### Workflow Improvements

- Separated Excel import from form filling.
- Added dedicated Fill Form button.
- Added ability to reuse previously imported test cases without re-importing files.

### Improved

- Reduced repetitive Excel imports during QA testing.
- Improved test case reusability.
- Improved popup workflow and usability.
- Improved visibility of currently loaded test cases.

### Refactored

- Introduced storage layer abstraction (`storage.js`).
- Added test case storage APIs.
- Added active test case loading workflow.
- Refactored import process to support future test case management features.

### Fixed

- Improved popup state management after imports.
- Improved handling of imported test case information.
- Improved test case persistence across popup sessions.

---

# v1.4.0 - Test Case Storage Foundation

## Features

### Import / Fill Separation

- Split the previous Import workflow into two independent actions:
  - Import Excel
  - Fill Form
- Imported Excel files are now loaded into memory before form filling.
- Added a dedicated Fill Form button.

### Test Case Storage

- Added persistent test case storage using Chrome Storage.
- Imported Excel files are now automatically saved as test cases.
- Added storage APIs for saving and retrieving test cases.
- Established the foundation for future multiple test case management.

### Import Information

- Added loaded file display in popup.
- Added row count display for imported Excel data.
- Improved visibility of currently loaded test cases.

## Improvements

- Improved architecture by separating file processing from form filling.
- Simplified future implementation of:
  - Multiple test cases
  - Saved test case management
  - Folder import
  - Test case libraries

## Refactoring

- Added storage.js module.
- Added STORAGE_KEYS configuration constants.
- Deprecated direct Excel-to-form workflow.
- Refactored import flow to support future storage-based operations.

## Known Issues

- Test case selection UI is under development.
- Stored test cases are currently accessible through storage APIs only.
- Folder import and multi-file import are planned for future releases.

---

## v1.3.1 - Import Workflow Refactoring

### Improvements

- Split Excel import and form filling into separate actions.
- Added dedicated `Fill Form` button.
- Added in-memory storage for imported Excel data.
- Added loaded file information display in popup.
- Added validation to prevent filling before a file is loaded.

### Refactoring

- Decoupled Excel loading from form filling workflow.
- Introduced `FILL_FORM` action for future test case management features.
- Prepared application architecture for multiple test case support.

### Known Issues

- Excel parsing in popup currently requires SheetJS (`xlsx.full.min.js`) to be loaded in popup context.

---

# v1.3.0 - Import Validation & Usability Improvements

## New Features

### Custom Export File Names

- Added support for custom Excel file names during export.
- Users can now specify a file name before saving exported data.

### Import File Tracking

- Added display of the most recently imported Excel file.
- Last imported file name is retained to assist with troubleshooting and validation.

### Excel Structure Validation

- Added structure validation during Excel import.
- Detects mismatches between the imported Excel template and the current APWMS form structure.
- Added field mapping mismatch reporting to help identify compatibility issues after APWMS form updates.

---

## v1.2.2

### Improvements

- Standardized import/export logging format
- Added structured logging for import, export, repeat section handling and field filling
- Improved warning and error message consistency
- Centralized debug configuration in constants.js
- Added configurable debug flags:
  - DEBUG.REPEAT
  - DEBUG.LABELS
  - DEBUG.HIGHLIGHT
  - DEBUG.KEYWORDS

### Maintenance

- Removed temporary debugging logs used during repeat section investigation
- Improved code readability and troubleshooting workflow

---

## v1.2.1

### Fixes

- Fixed repeat section expansion failing after form rerender
- Fixed keyword repeat section synchronization
- Fixed incomplete expansion when multiple additions were required
- Improved reliability of dynamic repeat section handling during import

### Improvements

- Improved import stability for forms containing repeat sections

### Features
- Optimized import pass calculation
- Improved popup UI layout

### UI
- Redesigned popup styling
- Grouped utility actions horizontally
- Added extension icon assets
- Improved visual consistency and readability

### Documentation
- Added release screenshots to README
- Added release checklist
- Expanded changelog history

### Refactoring
- Split content script into feature modules
- Centralized constants and simplified action handling
- Standardized naming conventions

---

## v1.2.0

### Features
- Added import progress overlay
- Added repeat section cleanup during import
- Added repeat section synchronization during import
- Added support for keyword repeat sections

### Improvements
- Improved repeat count detection
- Improved dynamic form import workflow
- Reduced manual form preparation before import

---

## v1.1.0

### Features
- Added import progress overlay

### Improvements
- Improved repeat section field label detection

### Refactoring
- Split content script into feature modules
- Centralized constants and simplified action handling
- Standardized naming conventions

---

## v1.0.2

### Fixes
- Fixed repeat section detection
- Fixed repeat section expansion

---

## v1.0.1

### Fixes
- Added support for Ant Design checkbox import

---

## v1.0.0

### Features
- Added Excel import support
- Added Excel export support
- Added dynamic field support

---

## Initial Development

### Prototype
- Initial QA Form Filler extension