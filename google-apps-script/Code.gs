/*=========================================================
 Alexinda Link In Bio
 Google Apps Script Backend
 File : Code.gs
 Version : 1.0
=========================================================*/

/*
===========================================================

Required Google Sheets

1. Config
2. SocialLinks
3. Products
4. Downloads
5. Analytics

===========================================================
*/

/*=========================================================
CONFIGURATION
=========================================================*/

const CONFIG = {

  SPREADSHEET_ID:
    "YOUR_GOOGLE_SHEET_ID"

};

/*=========================================================
OPEN SHEET
=========================================================*/

function db() {

  return SpreadsheetApp.openById(
    CONFIG.SPREADSHEET_ID
  );

}

/*=========================================================
GET SHEET
=========================================================*/

function sheet(name) {

  return db().getSheetByName(name);

}

/*=========================================================
JSON RESPONSE
=========================================================*/

function json(data) {

  return ContentService

    .createTextOutput(

      JSON.stringify(data)

    )

    .setMimeType(

      ContentService.MimeType.JSON

    );

}

/*=========================================================
HEADERS
=========================================================*/

function success(data) {

  return json({

    success: true,

    data: data

  });

}

function error(message) {

  return json({

    success: false,

    message: message

  });

}

/*=========================================================
GET REQUEST
=========================================================*/

function doGet(e) {

  try {

    const action =
      e.parameter.action || "";

    switch(action){

      case "social":

        return success(

          getSocialLinks()

        );

      case "products":

        return success(

          getProducts()

        );

      case "downloads":

        return success(

          getDownloads()

        );

      case "config":

        return success(

          getConfig()

        );

      case "ping":

        return success({

          status:"online"

        });

      default:

        return error(

          "Invalid Action"

        );

    }

  }

  catch(err){

    return error(

      err.toString()

    );

  }

}

/*=========================================================
POST REQUEST
=========================================================*/

function doPost(e){

  try{

    const body =
      JSON.parse(

        e.postData.contents

      );

    const event =
      body.event || "";

    switch(event){

      default:

        saveAnalytics(body);

        return success({

          saved:true

        });

    }

  }

  catch(err){

    return error(

      err.toString()

    );

  }

}

/*=========================================================
READ SHEET
=========================================================*/

function readSheet(name){

  const ws = sheet(name);

  const values =
    ws.getDataRange().getValues();

  const headers =
    values.shift();

  return values.map(row=>{

    let obj={};

    headers.forEach(

      (header,index)=>{

        obj[header]=row[index];

      }

    );

    return obj;

  });

}

/*=========================================================
SOCIAL LINKS
=========================================================*/

function getSocialLinks(){

  return readSheet(

    "SocialLinks"

  );

}

/*=========================================================
PRODUCTS
=========================================================*/

function getProducts(){

  return readSheet(

    "Products"

  );

}

/*=========================================================
DOWNLOADS
=========================================================*/

function getDownloads(){

  return readSheet(

    "Downloads"

  );

}

/*=========================================================
CONFIG
=========================================================*/

function getConfig(){

  return readSheet(

    "Config"

  )[0];

}

/*=========================================================
 Alexinda Link In Bio
 Google Apps Script Backend
 File : Code.gs
 Part : 2 (Analytics Engine)
=========================================================*/

/*=========================================================
SAVE ANALYTICS
=========================================================*/

function saveAnalytics(data) {

  const ws = sheet("Analytics");

  ws.appendRow([

    new Date(),                      // Timestamp

    data.event || "",

    data.sessionId || "",

    data.page || "",

    data.url || "",

    data.title || "",

    data.device || "",

    data.browser || "",

    data.os || "",

    data.language || "",

    data.screen || "",

    data.referrer || "",

    data.target || "",

    data.platform || "",

    data.product || "",

    data.theme || "",

    data.network || "",

    data.duration || "",

    JSON.stringify(data)

  ]);

}

/*=========================================================
TODAY
=========================================================*/

function todayKey(){

  return Utilities.formatDate(

    new Date(),

    Session.getScriptTimeZone(),

    "yyyy-MM-dd"

  );

}

/*=========================================================
VISITOR COUNTER
=========================================================*/

function increaseVisitorCount(){

  const ws = sheet("Stats");

  const rows = ws.getDataRange().getValues();

  const today = todayKey();

  for(let i=1;i<rows.length;i++){

    if(rows[i][0] == today){

      ws.getRange(i+1,2)

      .setValue(

        Number(rows[i][1])+1

      );

      return;

    }

  }

  ws.appendRow([

    today,

    1,

    0,

    0,

    0,

    0

  ]);

}

/*=========================================================
BUTTON CLICK
=========================================================*/

function increaseButtonClick(){

  const ws = sheet("Stats");

  const rows = ws.getDataRange().getValues();

  const today = todayKey();

  for(let i=1;i<rows.length;i++){

    if(rows[i][0] == today){

      ws.getRange(i+1,3)

      .setValue(

        Number(rows[i][2])+1

      );

      return;

    }

  }

}

/*=========================================================
PRODUCT CLICK
=========================================================*/

function increaseProductClick(){

  const ws = sheet("Stats");

  const rows = ws.getDataRange().getValues();

  const today = todayKey();

  for(let i=1;i<rows.length;i++){

    if(rows[i][0] == today){

      ws.getRange(i+1,4)

      .setValue(

        Number(rows[i][3])+1

      );

      return;

    }

  }

}

/*=========================================================
SOCIAL CLICK
=========================================================*/

function increaseSocialClick(){

  const ws = sheet("Stats");

  const rows = ws.getDataRange().getValues();

  const today = todayKey();

  for(let i=1;i<rows.length;i++){

    if(rows[i][0] == today){

      ws.getRange(i+1,5)

      .setValue(

        Number(rows[i][4])+1

      );

      return;

    }

  }

}

/*=========================================================
DOWNLOAD CLICK
=========================================================*/

function increaseDownload(){

  const ws = sheet("Stats");

  const rows = ws.getDataRange().getValues();

  const today = todayKey();

  for(let i=1;i<rows.length;i++){

    if(rows[i][0] == today){

      ws.getRange(i+1,6)

      .setValue(

        Number(rows[i][5])+1

      );

      return;

    }

  }

}

/*=========================================================
EVENT ROUTER
=========================================================*/

function processAnalytics(data){

  saveAnalytics(data);

  switch(data.event){

    case "page_view":

      increaseVisitorCount();

      break;

    case "button_click":

      increaseButtonClick();

      break;

    case "product_click":

      increaseProductClick();

      break;

    case "buy_now":

      increaseProductClick();

      break;

    case "social_click":

      increaseSocialClick();

      break;

    case "download":

      increaseDownload();

      break;

  }

}

/*=========================================================
UPDATE doPost()
Replace saveAnalytics(body);
With:

processAnalytics(body);

=========================================================*/

/*
Replace this:

saveAnalytics(body);

With:

processAnalytics(body);

*/

/*=========================================================
ERROR LOGGER
=========================================================*/

function logError(error){

  const ws = sheet("Errors");

  ws.appendRow([

    new Date(),

    error.toString()

  ]);

}

/*=========================================================
SAFE EXECUTE
=========================================================*/

function execute(callback){

  try{

    return callback();

  }

  catch(error){

    logError(error);

    return error(error);

  }

}

/*=========================================================
END OF PART 2
=========================================================*/

/*=========================================================
 Alexinda Link In Bio
 Google Apps Script Backend
 File : Code.gs
 Part : 3 (Installer & Database Setup)
=========================================================*/

/*=========================================================
INSTALL DATABASE
Run Once
=========================================================*/

function install() {

  createConfigSheet();

  createSocialSheet();

  createProductsSheet();

  createDownloadsSheet();

  createAnalyticsSheet();

  createStatsSheet();

  createErrorsSheet();

  Logger.log("Alexinda Database Installed Successfully.");

}

/*=========================================================
CREATE SHEET
=========================================================*/

function ensureSheet(name) {

  const ss = db();

  let ws = ss.getSheetByName(name);

  if (!ws) {

    ws = ss.insertSheet(name);

  }

  return ws;

}

/*=========================================================
CONFIG
=========================================================*/

function createConfigSheet() {

  const ws = ensureSheet("Config");

  if (ws.getLastRow() > 0) return;

  ws.appendRow([

    "SiteName",

    "Tagline",

    "ProfileImage",

    "CoverImage",

    "PrimaryColor",

    "SecondaryColor",

    "AccentColor",

    "Email",

    "Website",

    "Version"

  ]);

  ws.appendRow([

    "Alexinda",

    "Social Media Content Creator",

    "https://l1nk.dev/m6f2ud2",

    "",

    "#2563EB",

    "#0F172A",

    "#F59E0B",

    "example@gmail.com",

    "https://example.com",

    "1.0"

  ]);

}

/*=========================================================
SOCIAL LINKS
=========================================================*/

function createSocialSheet() {

  const ws = ensureSheet("SocialLinks");

  if (ws.getLastRow() > 0) return;

  ws.appendRow([

    "Platform",

    "Title",

    "URL",

    "Icon",

    "Description",

    "Active",

    "Order"

  ]);

}

/*=========================================================
PRODUCTS
=========================================================*/

function createProductsSheet() {

  const ws = ensureSheet("Products");

  if (ws.getLastRow() > 0) return;

  ws.appendRow([

    "Name",

    "Price",

    "Description",

    "Image",

    "BuyLink",

    "Badge",

    "Category",

    "Active",

    "Order"

  ]);

}

/*=========================================================
DOWNLOADS
=========================================================*/

function createDownloadsSheet() {

  const ws = ensureSheet("Downloads");

  if (ws.getLastRow() > 0) return;

  ws.appendRow([

    "Title",

    "Description",

    "FileURL",

    "Icon",

    "Active",

    "Order"

  ]);

}

/*=========================================================
ANALYTICS
=========================================================*/

function createAnalyticsSheet() {

  const ws = ensureSheet("Analytics");

  if (ws.getLastRow() > 0) return;

  ws.appendRow([

    "Timestamp",

    "Event",

    "SessionID",

    "Page",

    "URL",

    "Title",

    "Device",

    "Browser",

    "OS",

    "Language",

    "Screen",

    "Referrer",

    "Target",

    "Platform",

    "Product",

    "Theme",

    "Network",

    "Duration",

    "Payload"

  ]);

}

/*=========================================================
STATS
=========================================================*/

function createStatsSheet() {

  const ws = ensureSheet("Stats");

  if (ws.getLastRow() > 0) return;

  ws.appendRow([

    "Date",

    "Visitors",

    "Buttons",

    "Products",

    "Social",

    "Downloads"

  ]);

}

/*=========================================================
ERRORS
=========================================================*/

function createErrorsSheet() {

  const ws = ensureSheet("Errors");

  if (ws.getLastRow() > 0) return;

  ws.appendRow([

    "Timestamp",

    "Message"

  ]);

}

/*=========================================================
RESET ANALYTICS
=========================================================*/

function resetAnalytics() {

  const ws = sheet("Analytics");

  ws.clear();

  createAnalyticsSheet();

}

/*=========================================================
RESET STATS
=========================================================*/

function resetStats() {

  const ws = sheet("Stats");

  ws.clear();

  createStatsSheet();

}

/*=========================================================
DATABASE VERSION
=========================================================*/

function version() {

  return {

    name: "Alexinda Link In Bio",

    backend: "Google Apps Script",

    version: "1.0"

  };

}

/*=========================================================
END OF PART 3
=========================================================*/

/*=========================================================
 Alexinda Link In Bio
 Google Apps Script Backend
 File : Code.gs
 Part : 4 (Dashboard API)
=========================================================*/

/*=========================================================
UPDATE doGet()

Add these cases inside switch(action)

case "dashboard":
  return success(getDashboard());

case "summary":
  return success(getSummary());

case "recent":
  return success(getRecentAnalytics());

=========================================================*/

/*=========================================================
DASHBOARD
=========================================================*/

function getDashboard() {

  return {

    summary: getSummary(),

    today: getTodayStats(),

    recent: getRecentAnalytics(),

    topProducts: getTopProducts(),

    topSocials: getTopSocials()

  };

}

/*=========================================================
SUMMARY
=========================================================*/

function getSummary() {

  const analytics = sheet("Analytics");

  const stats = sheet("Stats");

  const analyticsRows = Math.max(

    analytics.getLastRow() - 1,

    0

  );

  const values = stats

    .getDataRange()

    .getValues();

  let visitors = 0;

  let buttonClicks = 0;

  let productClicks = 0;

  let socialClicks = 0;

  let downloads = 0;

  for (let i = 1; i < values.length; i++) {

    visitors += Number(values[i][1] || 0);

    buttonClicks += Number(values[i][2] || 0);

    productClicks += Number(values[i][3] || 0);

    socialClicks += Number(values[i][4] || 0);

    downloads += Number(values[i][5] || 0);

  }

  return {

    visitors,

    buttonClicks,

    productClicks,

    socialClicks,

    downloads,

    totalEvents: analyticsRows

  };

}

/*=========================================================
TODAY
=========================================================*/

function getTodayStats() {

  const ws = sheet("Stats");

  const rows = ws.getDataRange().getValues();

  const today = todayKey();

  for (let i = 1; i < rows.length; i++) {

    if (rows[i][0] == today) {

      return {

        date: today,

        visitors: rows[i][1],

        buttons: rows[i][2],

        products: rows[i][3],

        socials: rows[i][4],

        downloads: rows[i][5]

      };

    }

  }

  return {

    date: today,

    visitors: 0,

    buttons: 0,

    products: 0,

    socials: 0,

    downloads: 0

  };

}

/*=========================================================
RECENT EVENTS
=========================================================*/

function getRecentAnalytics(limit) {

  limit = limit || 25;

  const ws = sheet("Analytics");

  const values = ws.getDataRange().getValues();

  if (values.length <= 1) {

    return [];

  }

  const headers = values.shift();

  const recent = values.slice(-limit).reverse();

  return recent.map(function(row){

    const obj = {};

    headers.forEach(function(h,index){

      obj[h] = row[index];

    });

    return obj;

  });

}

/*=========================================================
TOP PRODUCTS
=========================================================*/

function getTopProducts() {

  return countEvents(

    "product_click",

    "Product"

  );

}

/*=========================================================
TOP SOCIALS
=========================================================*/

function getTopSocials() {

  return countEvents(

    "social_click",

    "Platform"

  );

}

/*=========================================================
COUNT EVENTS
=========================================================*/

function countEvents(eventName,columnName){

  const ws = sheet("Analytics");

  const values = ws.getDataRange().getValues();

  if(values.length<=1) return [];

  const headers = values[0];

  const eventIndex = headers.indexOf("Event");

  const valueIndex = headers.indexOf(columnName);

  const result = {};

  for(let i=1;i<values.length;i++){

    if(values[i][eventIndex] != eventName)

      continue;

    const value = values[i][valueIndex];

    if(!value)

      continue;

    result[value] =

      (result[value] || 0) + 1;

  }

  return Object.keys(result)

    .map(function(key){

      return {

        name:key,

        clicks:result[key]

      };

    })

    .sort(function(a,b){

      return b.clicks-a.clicks;

    });

}

/*=========================================================
END OF PART 4
=========================================================*/

/*=========================================================
 Alexinda Link In Bio
 Google Apps Script Backend
 File : Code.gs
 Part : 5 (CRUD Operations)
=========================================================*/

/*
=========================================================

Add these cases inside doPost()

case "addProduct":
    return success(addProduct(body));

case "updateProduct":
    return success(updateProduct(body));

case "deleteProduct":
    return success(deleteProduct(body));

case "addSocial":
    return success(addSocial(body));

case "updateSocial":
    return success(updateSocial(body));

case "deleteSocial":
    return success(deleteSocial(body));

case "addDownload":
    return success(addDownload(body));

case "updateDownload":
    return success(updateDownload(body));

case "deleteDownload":
    return success(deleteDownload(body));

=========================================================
*/

/*=========================================================
FIND ROW
=========================================================*/

function findRow(sheetName, column, value) {

  const ws = sheet(sheetName);

  const values = ws.getDataRange().getValues();

  const headers = values[0];

  const index = headers.indexOf(column);

  if (index === -1) return -1;

  for (let i = 1; i < values.length; i++) {

    if (String(values[i][index]) === String(value)) {

      return i + 1;

    }

  }

  return -1;

}

/*=========================================================
ADD PRODUCT
=========================================================*/

function addProduct(data) {

  const ws = sheet("Products");

  ws.appendRow([

    data.Name || "",

    data.Price || "",

    data.Description || "",

    data.Image || "",

    data.BuyLink || "",

    data.Badge || "",

    data.Category || "",

    data.Active || true,

    data.Order || 999

  ]);

  return {

    message: "Product Added"

  };

}

/*=========================================================
UPDATE PRODUCT
=========================================================*/

function updateProduct(data) {

  const row = findRow(

    "Products",

    "Name",

    data.Name

  );

  if (row === -1)

    throw "Product Not Found";

  const ws = sheet("Products");

  ws.getRange(row,1,1,9).setValues([[

    data.Name,

    data.Price,

    data.Description,

    data.Image,

    data.BuyLink,

    data.Badge,

    data.Category,

    data.Active,

    data.Order

  ]]);

  return {

    message:"Updated"

  };

}

/*=========================================================
DELETE PRODUCT
=========================================================*/

function deleteProduct(data){

  const row = findRow(

    "Products",

    "Name",

    data.Name

  );

  if(row==-1)

    throw "Product Not Found";

  sheet("Products")

  .deleteRow(row);

  return {

    message:"Deleted"

  };

}

/*=========================================================
ADD SOCIAL
=========================================================*/

function addSocial(data){

  sheet("SocialLinks")

  .appendRow([

    data.Platform,

    data.Title,

    data.URL,

    data.Icon,

    data.Description,

    data.Active,

    data.Order

  ]);

  return {

    message:"Added"

  };

}

/*=========================================================
UPDATE SOCIAL
=========================================================*/

function updateSocial(data){

  const row = findRow(

    "SocialLinks",

    "Platform",

    data.Platform

  );

  if(row==-1)

    throw "Not Found";

  sheet("SocialLinks")

  .getRange(row,1,1,7)

  .setValues([[

    data.Platform,

    data.Title,

    data.URL,

    data.Icon,

    data.Description,

    data.Active,

    data.Order

  ]]);

  return {

    message:"Updated"

  };

}

/*=========================================================
DELETE SOCIAL
=========================================================*/

function deleteSocial(data){

  const row = findRow(

    "SocialLinks",

    "Platform",

    data.Platform

  );

  if(row==-1)

    throw "Not Found";

  sheet("SocialLinks")

  .deleteRow(row);

  return {

    message:"Deleted"

  };

}

/*=========================================================
ADD DOWNLOAD
=========================================================*/

function addDownload(data){

  sheet("Downloads")

  .appendRow([

    data.Title,

    data.Description,

    data.FileURL,

    data.Icon,

    data.Active,

    data.Order

  ]);

  return {

    message:"Added"

  };

}

/*=========================================================
UPDATE DOWNLOAD
=========================================================*/

function updateDownload(data){

  const row = findRow(

    "Downloads",

    "Title",

    data.Title

  );

  if(row==-1)

    throw "Not Found";

  sheet("Downloads")

  .getRange(row,1,1,6)

  .setValues([[

    data.Title,

    data.Description,

    data.FileURL,

    data.Icon,

    data.Active,

    data.Order

  ]]);

  return {

    message:"Updated"

  };

}

/*=========================================================
DELETE DOWNLOAD
=========================================================*/

function deleteDownload(data){

  const row = findRow(

    "Downloads",

    "Title",

    data.Title

  );

  if(row==-1)

    throw "Not Found";

  sheet("Downloads")

  .deleteRow(row);

  return {

    message:"Deleted"

  };

}

/*=========================================================
END OF PART 5
=========================================================*/

