// The funniest text your dog would send you.
// Deadpan lowercase dog logic: the stick cannot come inside, so the
// dog has simply moved out, with forwarding instructions.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = "i found a stick. it is too big for the door. i live in the yard now. please forward my dinner and tell the couch i loved it.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
