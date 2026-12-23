# Connection Extractor

Version 1.0.0

A lightweight, privacy-conscious Chrome extension for
importing, organizing and exporting LinkedIn connection
data from downloaded CSV archives.

## Features

- LinkedIn Connections.csv import
- Contact normalization
- Email format validation
- Case-insensitive email deduplication
- Contact statistics
- Search by name, email, company and position
- Email status filtering
- Paginated contacts table
- LinkedIn profile links
- CSV export
- Unique valid-email export
- Fully local data processing

## Technology Stack

- JavaScript
- React
- Vite
- Papa Parse
- Node.js native test runner
- Oxlint
- Chrome Extension Manifest V3

## Development

Install the project dependencies:

    npm ci

Start the development server:

    npm run dev

## Testing

    npm test
    npm run lint

## Production Build

    npm run build

The production Chrome extension is generated inside
the dist/ directory.

## Chrome Installation

1. Build the project.
2. Open chrome://extensions in Google Chrome.
3. Enable Developer mode.
4. Select Load unpacked.
5. Select the generated dist/ directory.
6. Click the Connection Extractor toolbar icon.

## Usage

1. Download your LinkedIn connections data archive.
2. Locate Connections.csv in the downloaded archive.
3. Open Connection Extractor.
4. Import the CSV file.
5. Review the contact statistics.
6. Search or filter the imported contacts.
7. Select an export mode.
8. Download the resulting CSV file.

## Export Modes

- All contacts
- Contacts with valid-format emails
- Contacts with unique valid-format emails

Exports operate on the currently filtered contacts.

## Privacy

All CSV processing takes place locally in the browser.

The application does not upload contact data, use
external APIs, scrape LinkedIn, or communicate with
a backend server.

Imported contacts are stored temporarily in memory.
Refreshing or closing the application clears this data.

## Limitations

The application only extracts information already
available in the imported CSV file.

It cannot recover missing or hidden email addresses.

The supported CSV format requires First Name,
Last Name and Email Address columns. Archives without
these columns are rejected.

LinkedIn may restrict the information available in
downloaded connection archives.

Email validation checks address formatting only.
It does not verify ownership or deliverability.

The application is not affiliated with LinkedIn.

## Project Status

Version 1.0.0 is the final planned release.
No further feature development is currently planned.
