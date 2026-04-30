import fs from "fs";

export function logError(msg: string) {
  fs.appendFileSync("../errors.log", msg + "\n");
}