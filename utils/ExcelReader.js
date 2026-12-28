
import XLSX from "xlsx"

export function readExcel(sheetName){

    const workBook = XLSX.readFile("test-data/Book (2).xlsx")

    const workSheet = workBook.Sheets[sheetName]

    const userDatas = XLSX.utils.sheet_to_json(workSheet)

    return userDatas;

}















