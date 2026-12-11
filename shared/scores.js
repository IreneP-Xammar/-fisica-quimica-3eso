// Rècords locals: puntuacions numèriques, sense dades personals.
window.FQScores = {
 key:"fq-arcade:scores:v1",
 read(){try{const data=JSON.parse(localStorage.getItem(this.key)||"{}");return data && typeof data==="object" && !Array.isArray(data)?data:{};}catch{return {};}},
 save(id,score){if(typeof id!=="string"||!Number.isFinite(score)||score<0)return false;try{const data=this.read();const old=Object.hasOwn(data,id)?data[id]:0;Object.defineProperty(data,id,{value:Math.max(Number(old)||0,score),enumerable:true,configurable:true,writable:true});localStorage.setItem(this.key,JSON.stringify(data));return true;}catch{return false;}}
};