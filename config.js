// Settings for the Bank Ledger app. See SETUP.md.
window.CONFIG = {
  // Application (client) ID from the "Bank Ledger" Microsoft app registration (SETUP.md, step 2).
  CLIENT_ID: '365f0e9a-a9c3-41a2-a2bb-64350ee6a1b4',

  // Where the bank ledger is inside your OneDrive, with folders separated by /.
  FILE_PATH: 'Srinivas/Bank Statements/Banks ledger.xlsx',

  // A folder next to the ledger that gets one backup copy on each day you make changes.
  // Set to '' to turn daily backups off.
  BACKUP_FOLDER: 'Bank Ledger Backups',

  // Microsoft endpoints for personal accounts (Microsoft 365 Family). Leave as they are.
  AUTHORITY: 'https://login.microsoftonline.com/consumers/oauth2/v2.0',
  GRAPH: 'https://graph.microsoft.com/v1.0',
};
