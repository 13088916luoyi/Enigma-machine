const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/* 8历史转子 */
const ROTORS={
    I:{w:"EKMFLGDQVZNTOWYHXUSPAIBRCJ",n:"Q"},
    II:{w:"AJDKSIRUXBLHWTMCQGZNPYFVOE",n:"E"},
    III:{w:"BDFHJLCPRTXVZNYEIWGAKMUSQO",n:"V"},
    IV:{w:"ESOVPZJAYQUIRHXLNFTGKDCMWB",n:"J"},
    V:{w:"VZBRGITYUPSDNHLXAWMJQOFECK",n:"Z"},
    VI:{w:"JPGVOUMFYQBENHZRDKASXLICTW",n:"ZM"},
    VII:{w:"NZJHGRCXMYSWBOUFAIVLPEKQDT",n:"ZM"},
    VIII:{w:"FKQHTLXOCBJSPDZRAMEWNIUYGV",n:"ZM"},
    Beta:{w:"LEYJVCNIXWPBQMDRTAKZGFUHOS",n:""},
    Gamma:{w:"FSOKANUERHMBTIYCWLQPZXVGJD",n:""}
};

const REFLECTORS={
    B_thin:"ENKQAUYWJICOPBLMDXZVFTHRGS",
    C_thin:"RDOBJNTKVEHMLFCWZAXGYIPSUQ"
};
const rotorTypes=["I","II","III","IV","V","VI","VII","VIII"];
const greekRotors=["Beta","Gamma"];
const reflectorTypes=["B_thin","C_thin"];
const lampLayout=["QWERTZUIOP","ASDFGHJK","PYXCVBNML"];
const keyLayout=["QWERTZUIOP","ASDFGHJK","PYXCVBNML"];

class Rotor{
    constructor(type,pos=0,ring=0){
        this.type=type;
        this.w=ROTORS[type].w;
        this.n=ROTORS[type].n;
        this.pos=pos;
        this.ring=ring;
    }
    atNotch(){
        if(!this.n){return false;}
        const notchIndex=(this.pos-this.ring+26)%26;
        return this.n.includes(alphabet[notchIndex]);
    }
    step(){this.pos=(this.pos+1)%26;}
    f(c){
        let i=(alphabet.indexOf(c)+this.pos-this.ring+26)%26;
        let m=this.w[i];
        return alphabet[(alphabet.indexOf(m)-this.pos+this.ring+26)%26];
    }
    b(c){
        let i=(alphabet.indexOf(c)+this.pos-this.ring+26)%26;
        let idx=this.w.indexOf(alphabet[i]);
        return alphabet[(idx-this.pos+this.ring+26)%26];
    }
}

class Enigma{
    constructor(){
        this.rotors=[new Rotor("I"),new Rotor("II"),new Rotor("III"),new Rotor("Beta")];
        this.reflector="B_thin";
        this.plug={};
    }
    swap(c){return this.plug[c]||c;}
    step(){
        const [L,M,R]=this.rotors;
        if(M.atNotch()){L.step();M.step();}
        else if(R.atNotch()){M.step();}
        R.step();
    }
    encrypt(c){
        const [L,M,R,G]=this.rotors;
        this.step();
        updateRotorsUI();
        c=this.swap(c);
        c=R.f(c);
        c=M.f(c);
        c=L.f(c);
        c=G.f(c);
        c=REFLECTORS[this.reflector][alphabet.indexOf(c)];
        c=G.b(c);
        c=L.b(c);
        c=M.b(c);
        c=R.b(c);
        c=this.swap(c);
        return c;
    }
    setRotor(index,type){
        const current=this.rotors[index];
        this.rotors[index]=new Rotor(type,current.pos,current.ring);
    }
    setPosition(index,pos){
        this.rotors[index].pos=pos;
    }
    setRing(index,ring){
        this.rotors[index].ring=ring;
    }
    setReflector(type){
        this.reflector=type;
    }
}

let machine=new Enigma();
let notebookText="";

/* UI 初始化 */
function init(){
    createKeyboard();
    createLampboard();
    createPlugboard();
    setupRotorControls();
    setupReflectorControl();
    setupControlBar();
    setupHoldHandlers();
    updateRotorsUI();
    renderNotebook();
    syncStageHeight();
}

function createKeyboard(){
    const kb=document.getElementById("keyboard");
    kb.innerHTML="";
    keyLayout.forEach((row,idx)=>{
        const rowEl=document.createElement("div");
        rowEl.className=`key-row${idx?` offset-${idx}`:""}`;
        row.split("").forEach(c=>{
            let k=document.createElement("div");
            k.className="key";
            k.innerText=c;
            k.dataset.letter=c;
            k.onmousedown=()=>pressKeyStart(c);
            k.onmouseup=pressKeyEnd;
            k.onmouseleave=pressKeyEnd;
            rowEl.appendChild(k);
        });
        kb.appendChild(rowEl);
    });
}

function createLampboard(){
    const lb=document.getElementById("lampboard");
    lb.innerHTML="";
    lampLayout.forEach((row,idx)=>{
        const rowEl=document.createElement("div");
        rowEl.className=`lamp-row${idx?` offset-${idx}`:""}`;
        row.split("").forEach(c=>{
            let l=document.createElement("div");
            l.className="lamp";
            l.id="lamp-"+c;
            l.innerText=c;
            rowEl.appendChild(l);
        });
        lb.appendChild(rowEl);
    });
}

function updateRotorsUI(){
    document.querySelectorAll(".rotor-display").forEach((r,i)=>{
        let rotor=machine.rotors[i];
        r.innerText=alphabet[rotor.pos];
    });
    syncRotorControls();
}

document.querySelectorAll(".rotor-stack").forEach((stack,i)=>{
    stack.querySelectorAll(".rotor-btn").forEach(btn=>{
        btn.onclick=()=>{
            const dir=btn.dataset.action==="up"?1:-1;
            machine.rotors[i].pos=(machine.rotors[i].pos+dir+26)%26;
            updateRotorsUI();
        };
    });
});

let activeLamp=null;
function pressKeyStart(c){
    let enc=machine.encrypt(c);
    activeLamp=enc;
    lightLamp(enc);
    notebookText+=enc;
    renderNotebook();
}

function pressKeyEnd(){
    if(!activeLamp){return;}
    clearLamps();
    activeLamp=null;
}

function addSpace(){
    notebookText+=" ";
    renderNotebook();
}

function deleteLast(){
    notebookText=notebookText.slice(0,-1);
    renderNotebook();
}

function lightLamp(c){
    clearLamps();
    document.getElementById("lamp-"+c).classList.add("active");
}

function clearLamps(){
    document.querySelectorAll(".lamp").forEach(l=>l.classList.remove("active"));
}

function clearNotebook(){
    notebookText="";
    renderNotebook();
}

let selected=null;
let plugColorIndex=0;
const plugColors=["#f2d16b","#77c2ff","#f58ab0","#a5e070","#f0a35e","#c29bff"];
const plugColorMap={};
const plugCurveMap={};
function createPlugboard(){
    const grid=document.getElementById("plugGrid");
    alphabet.split("").forEach(c=>{
        let hole=document.createElement("div");
        hole.className="plug-hole";
        hole.innerText=c;
        hole.dataset.letter=c;
        hole.onclick=()=>selectPlug(c,hole);
        grid.appendChild(hole);
    });
}

function selectPlug(c,element){
    if(!selected){
        if(machine.plug[c]){removePair(c);}
        selected={c,element};
        element.classList.add("pending");
        return;
    }
    if(selected.c===c){
        selected.element.classList.remove("pending");
        selected=null;
        return;
    }
    if(machine.plug[c]){removePair(c);}
    if(machine.plug[selected.c]){removePair(selected.c);}
    const color=plugColors[plugColorIndex%plugColors.length];
    plugColorIndex++;
    machine.plug[selected.c]=c;
    machine.plug[c]=selected.c;
    plugColorMap[selected.c]=color;
    plugColorMap[c]=color;
    selected.element.classList.remove("pending");
    selected.element.style.backgroundColor=color;
    selected.element.style.color="#0f1418";
    selected.element.style.textShadow="none";
    element.style.backgroundColor=color;
    element.style.color="#0f1418";
    element.style.textShadow="none";
    drawLine(selected.element,element,color);
    selected=null;
}

function pairKey(a,b){
    return [a,b].sort().join("-");
}

function removePair(c){
    const other=machine.plug[c];
    if(!other){return;}
    const key=pairKey(c,other);
    const line=document.getElementById("line-"+key);
    if(line){line.remove();}
    delete machine.plug[c];
    delete machine.plug[other];
    delete plugColorMap[c];
    delete plugColorMap[other];
    delete plugCurveMap[key];
    const aEl=document.querySelector(`.plug-hole[data-letter="${c}"]`);
    const bEl=document.querySelector(`.plug-hole[data-letter="${other}"]`);
    if(aEl){aEl.style.backgroundColor="";aEl.style.color="";aEl.style.textShadow="";}
    if(bEl){bEl.style.backgroundColor="";bEl.style.color="";bEl.style.textShadow="";}
}

function drawLine(a,b,color){
    const svg=document.getElementById("plugSvg");
    const svgRect=svg.getBoundingClientRect();
    const aRect=a.getBoundingClientRect();
    const bRect=b.getBoundingClientRect();
    let line=document.createElementNS("http://www.w3.org/2000/svg","path");
    const key=pairKey(a.dataset.letter,b.dataset.letter);
    line.setAttribute("id","line-"+key);
    line.classList.add("plug-line");
    const x1=aRect.left-svgRect.left+aRect.width/2;
    const y1=aRect.top-svgRect.top+aRect.height/2;
    const x2=bRect.left-svgRect.left+bRect.width/2;
    const y2=bRect.top-svgRect.top+bRect.height/2;
    const dx=x2-x1;
    const dy=y2-y1;
    const len=Math.max(1,Math.hypot(dx,dy));
    const nx=-dy/len;
    const ny=dx/len;
    const curveIndex=plugCurveMap[key] ?? (plugColorIndex%6);
    plugCurveMap[key]=curveIndex;
    const curveMag=16+curveIndex*6;
    const cx=(x1+x2)/2 + nx*curveMag;
    const cy=(y1+y2)/2 + ny*curveMag;
    line.setAttribute("d",`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`);
    line.setAttribute("stroke",color);
    line.setAttribute("stroke-width","4");
    svg.appendChild(line);
}

function togglePlugboard(){
    document.querySelector(".machine-wrapper").classList.toggle("show-plugboard");
    updateToggleLabel();
    syncStageHeight();
}

init();

function setupRotorControls(){
    document.querySelectorAll(".rotor-control").forEach((control,i)=>{
        const typeSelect=control.querySelector(".rotor-type");
        const posSelect=control.querySelector(".rotor-pos");
        const ringSelect=control.querySelector(".rotor-ring");
        const types=i===3?greekRotors:rotorTypes;
        types.forEach(type=>{
            const option=document.createElement("option");
            option.value=type;
            option.innerText=type;
            typeSelect.appendChild(option);
        });
        alphabet.split("").forEach(ch=>{
            const option=document.createElement("option");
            option.value=ch;
            option.innerText=ch;
            posSelect.appendChild(option);
        });
        alphabet.split("").forEach(ch=>{
            const option=document.createElement("option");
            option.value=ch;
            option.innerText=ch;
            ringSelect.appendChild(option);
        });
        typeSelect.onchange=()=>{
            machine.setRotor(i,typeSelect.value);
            updateRotorsUI();
            enforceUniqueRotors();
        };
        posSelect.onchange=()=>{
            machine.setPosition(i,alphabet.indexOf(posSelect.value));
            updateRotorsUI();
        };
        ringSelect.onchange=()=>{
            machine.setRing(i,alphabet.indexOf(ringSelect.value));
            updateRotorsUI();
        };
    });
    syncRotorControls();
    enforceUniqueRotors();
}

function syncRotorControls(){
    document.querySelectorAll(".rotor-control").forEach((control,i)=>{
        const typeSelect=control.querySelector(".rotor-type");
        const posSelect=control.querySelector(".rotor-pos");
        const ringSelect=control.querySelector(".rotor-ring");
        typeSelect.value=machine.rotors[i].type;
        posSelect.value=alphabet[machine.rotors[i].pos];
        ringSelect.value=alphabet[machine.rotors[i].ring];
    });
}

function enforceUniqueRotors(){
    const selectedStandard=machine.rotors.slice(0,3).map(r=>r.type);
    document.querySelectorAll(".rotor-control").forEach((control,i)=>{
        const typeSelect=control.querySelector(".rotor-type");
        const isGreek=i===3;
        const current=machine.rotors[i].type;
        Array.from(typeSelect.options).forEach(option=>{
            if(isGreek){
                option.disabled=false;
                return;
            }
            option.disabled=selectedStandard.includes(option.value) && option.value!==current;
        });
    });
}

function setupControlBar(){
    const spaceBtn=document.getElementById("spaceKey");
    const deleteBtn=document.getElementById("deleteKey");
    const clearBtn=document.getElementById("clearKey");
    const toggleBtn=document.getElementById("togglePlugboardBtn");
    spaceBtn.onclick=addSpace;
    deleteBtn.onclick=deleteLast;
    clearBtn.onclick=clearNotebook;
    toggleBtn.onclick=togglePlugboard;
    updateToggleLabel();
}

function setupHoldHandlers(){
    document.addEventListener("mouseup",pressKeyEnd);
    document.addEventListener("mouseleave",pressKeyEnd);
}

function renderNotebook(){
    const textEl=document.getElementById("notebookContent");
    textEl.innerText=notebookText;
}

function updateToggleLabel(){
    const toggleBtn=document.getElementById("togglePlugboardBtn");
    const wrapper=document.querySelector(".machine-wrapper");
    toggleBtn.innerText=wrapper.classList.contains("show-plugboard")?"返回键盘":"插线板";
}

function syncStageHeight(){
    const wrapper=document.querySelector(".machine-wrapper");
    const machineEl=document.querySelector(".machine");
    const plugEl=document.querySelector(".plugboard-view");
    const height=Math.max(machineEl.offsetHeight,plugEl.offsetHeight);
    wrapper.style.height=`${height}px`;
}

function setupReflectorControl(){
    const select=document.getElementById("reflectorSelect");
    reflectorTypes.forEach(type=>{
        const option=document.createElement("option");
        option.value=type;
        option.innerText=type.replace("_thin"," thin");
        select.appendChild(option);
    });
    select.onchange=()=>{
        machine.setReflector(select.value);
    };
    select.value=machine.reflector;
}
