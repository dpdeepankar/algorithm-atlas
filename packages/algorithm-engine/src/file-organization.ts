export type FileOrganizationStrategy = "pile" | "sorted" | "direct" | "indexed";
export type FileRecord = { key: number; value: string };
export type FileOperation = { type: "lookup" | "insert" | "update" | "delete"; key: number; value?: string };
export type FileOrganizationMetrics = { blockReads: number; blockWrites: number; comparisons: number; overflowTraversals: number };
export type FileOrganizationSnapshot = { strategy: FileOrganizationStrategy; records: FileRecord[]; index: Array<{ key: number; block: number }>; metrics: FileOrganizationMetrics; message: string; found: boolean | null };
export type FileOrganizationTrace = { initial: FileOrganizationSnapshot; steps: FileOrganizationSnapshot[] };
const seed: FileRecord[] = [{key:12,value:"Ada"},{key:25,value:"Grace"},{key:37,value:"Linus"},{key:49,value:"Margaret"},{key:61,value:"Barbara"},{key:73,value:"Edsger"},{key:85,value:"Donald"}];
const clone=(r:FileRecord[])=>r.map(x=>({...x}));
export function createFileOrganizationTrace(strategy:FileOrganizationStrategy,operations:FileOperation[],blockCapacity=2,addressSpace=11):FileOrganizationTrace{
 if(!Number.isInteger(blockCapacity)||blockCapacity<1||blockCapacity>8)throw new Error("Block capacity must be an integer from 1 to 8.");
 if(!Number.isInteger(addressSpace)||addressSpace<5||addressSpace>31)throw new Error("Address space must be an integer from 5 to 31.");
 if(strategy==="direct"&&addressSpace<seed.length)throw new Error("Direct address space must fit the initial seven records.");
 let records=clone(seed);let slots:Array<FileRecord|null>=Array(addressSpace).fill(null);
 const metrics:FileOrganizationMetrics={blockReads:0,blockWrites:0,comparisons:0,overflowTraversals:0};
 const blocks=()=>Array.from({length:Math.ceil(records.length/blockCapacity)},(_,i)=>records.slice(i*blockCapacity,(i+1)*blockCapacity));
 const makeIndex=()=>blocks().map((b,i)=>({key:b[0]?.key??0,block:i}));
 const initial:FileOrganizationSnapshot={strategy,records:clone(records),index:makeIndex(),metrics:{...metrics},message:"Initial file loaded. Step through the deterministic operations.",found:null};
 const steps:FileOrganizationSnapshot[]=[];
 const emit=(message:string,found:boolean|null=null)=>steps.push({strategy,records:clone(records),index:makeIndex(),metrics:{...metrics},message,found});
 const rebuildSlots=()=>{slots=Array(addressSpace).fill(null);for(const r of records){let p=r.key%addressSpace;for(let n=0;n<addressSpace;n++){if(!slots[p]){slots[p]={...r};break;}p=(p+1)%addressSpace;}}};
 if(strategy==="direct")rebuildSlots();
 for(const op of operations){
  metrics.blockReads=0;metrics.blockWrites=0;metrics.comparisons=0;metrics.overflowTraversals=0;
  let foundIndex=-1,foundSlot=-1,insertionSlot=-1;
  if(strategy==="direct"){let p=op.key%addressSpace;for(let n=0;n<addressSpace;n++){metrics.blockReads++;metrics.comparisons++;if(!slots[p]){insertionSlot=p;break;}if(slots[p]!.key===op.key){foundSlot=p;break;}metrics.overflowTraversals++;p=(p+1)%addressSpace;}}
  else if(strategy==="pile"){for(let i=0;i<records.length;i++){if(i%blockCapacity===0)metrics.blockReads++;metrics.comparisons++;if(records[i].key===op.key){foundIndex=i;break;}}}
  else{const idx=strategy==="indexed"?makeIndex():blocks().map((b,i)=>({key:b[0]?.key??0,block:i}));let lo=0,hi=idx.length-1,target=-1;while(lo<=hi){const mid=(lo+hi)>>1;metrics.blockReads++;metrics.comparisons++;if(idx[mid].key<=op.key){target=mid;lo=mid+1;}else hi=mid-1;}if(target>=0){metrics.blockReads++;for(let i=idx[target].block*blockCapacity;i<Math.min(records.length,(idx[target].block+1)*blockCapacity);i++){metrics.comparisons++;if(records[i].key===op.key){foundIndex=i;break;}}}}
  const found=strategy==="direct"?foundSlot>=0:foundIndex>=0;
  if(op.type==="lookup"){emit(found?"Record found.":"Record not found.",found);continue;}
  if(op.type==="insert"){if(found){emit("Insert rejected: key already exists.",true);continue;}if(strategy==="direct"&&insertionSlot<0){emit("Insert failed: direct-address space is full.",false);continue;}const record={key:op.key,value:op.value??("Record "+op.key)};records.push(record);if(strategy==="sorted"||strategy==="indexed")records.sort((a,b)=>a.key-b.key);if(strategy==="direct"&&insertionSlot>=0)slots[insertionSlot]={...record};metrics.blockWrites=strategy==="direct"?1:Math.max(1,Math.ceil(records.length/blockCapacity));emit("Record inserted; placement and write cost recorded.",false);continue;}
  if(!found){emit("Operation skipped: key not found.",false);continue;}
  if(strategy==="direct"){records=records.map(r=>r.key===op.key?(op.type==="delete"?r:{...r,value:op.value??r.value}):r);if(op.type==="delete")records=records.filter(r=>r.key!==op.key);rebuildSlots();}
  else if(op.type==="delete")records.splice(foundIndex,1);
  else records[foundIndex]={...records[foundIndex],value:op.value??records[foundIndex].value};
  if(strategy==="sorted"||strategy==="indexed")records.sort((a,b)=>a.key-b.key);
  metrics.blockWrites=Math.max(1,Math.ceil(records.length/blockCapacity));emit(op.type==="delete"?"Record deleted.":"Record updated.",true);
 }
 return{initial,steps};
}
