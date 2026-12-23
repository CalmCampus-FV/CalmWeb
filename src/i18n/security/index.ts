import { collect } from "..";
import type en from "./en";
export default collect<typeof en>(import.meta.glob("./[a-z][a-z].ts", { eager: true }));
