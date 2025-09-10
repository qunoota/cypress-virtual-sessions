// runs before every spec automatically 
// this is to avoid the error on pages that do not have the video widget
Cypress.on('uncaught:exception', (err) => {
    if (err && (err.message?.includes('HTTP error! status: 400')
        || /licencetotest\.com/.test(err.stack || ''))) {
      return false;
    }
  })