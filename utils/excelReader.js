const ExcelJS = require('exceljs');

async function readExcelData(filePath, sheetName){

    const workbook = new ExcelJS.Workbook();
    
    await workbook.xlsx.readFile(filePath);
    console.log("Available sheets:", workbook.worksheets.map(s => s.name));
    const worksheet =workbook.getWorksheet(sheetName);

    if(!worksheet){

        throw new Error(`Sheet ${sheetName} not found in ${filePath}`);
    }
    
    const rows=[];

    //Convert each row to a JSON object
    worksheet.eachRow({includeEmpty:false}, (row,rowNumber)=> {

        if(rowNumber === 1){
            //ship header row
            return;
        }
        const rowData ={};
        row.eachCell((cell, colNumber)=>{
        const headerCell = worksheet.getRow(1).getCell(colNumber).value;
        rowData[headerCell]= cell.value;  
        });

        rows.push(rowData);

    });

    return rows;

}

module.exports = { readExcelData};