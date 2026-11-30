# QA Form Filler

Chrome extension for exporting APWMS forms, managing Excel-based test cases, support documents, and automatically filling forms.

![Main Screenshot](docs/screenshot-main.png)

- User Manual: [USER_MANUAL.md](docs/USER_MANUAL.md)

## Features

### Form Automation

- Export form data to Excel
- Import form data from Excel
- Fill forms from imported Excel data
- Excel structure validation
- Import and fill workflows separated for better control

### Repeat Section Support

- Automatic repeat section expansion
- Automatic repeat section cleanup
- Keyword section support

### Test Case Management

- Save imported Excel files as test cases
- Persistent test case storage
- Load saved test cases
- Delete saved test cases
- Multi-file Excel import
- Reuse imported data without re-importing
- Manage multiple test cases directly from the extension popup

### Support File Management

- Import PDF and supporting documents
- Persistent support file storage
- Preview support files directly from the popup
- Delete saved support files
- Reconstruct files from storage
- Store binary file content in local storage
- Automatic APWMS document upload
- Excel-driven support file attachment
- Upload support files directly into APWMS file-upload fields

### User Experience

- Import progress indicator
- Import file tracking
- Loaded test case display
- Custom export file names
- Support file preview
- Popup console logging
- Improved import experience
- Optimized form filling workflow

---

## Installation

1. Download the release package.
2. Open Chrome Extensions.
3. Enable Developer Mode.
4. Click **Load unpacked**.
5. Select the extension folder.

---

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Known Bug:

## road map


### ideas 
Restore the active test case when the popup reopens. The current “Loaded” state is held in popup memory, which resets when the popup closes. Persist the active test-case name and reload its data on startup, so the highlight and Fill buttons remain ready without importing again.

Make Fill actions safer. Before filling, show a short confirmation such as “Fill 3 sheets / 128 fields?” This helps prevent accidentally filling the wrong form or dataset.

Show action status and prevent duplicate clicks. Disable the clicked button while an operation is running, and show a clear success or error result when it finishes. For longer operations, include a Cancel option where feasible.

Add search to Saved Test Cases and Support Files. This will be helpful once those lists grow beyond a few entries.

Improve import feedback. Summarize which files were imported, replaced, skipped, or rejected—and why—rather than showing only totals.

Add a “Clear loaded test case” action. It would make it clear when no data is selected and prevent users from filling with an unintended dataset.