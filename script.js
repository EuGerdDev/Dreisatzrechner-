
let type = "percenttwo";
let seconarytype = "basevalue";
let proportional = [
    {
        proportional: [
            {
            sth: [
            {
                name: "sthone",
                id: "oneone",
            },
            {
                name: "sthone",
                id: "onetwo",
            },
            {
                name: "sthone",
                id: "onethree",
            }
            ],
            amount: [
            {
                name: "sthone",
                id: "twoone",
            },
            {
                name: "sthone",
                id: "twotwo",
            },
            {
                name: "sthone",
                id: "twothree",
            }
        ]
            
            }
        ],
        antiproportional: [
            {
            sth: [
            {
                name: "sthone",
                id: "oneone",
            },
            {
                name: "sthone",
                id: "onetwo",
            },
            {
                name: "sthone",
                id: "onethree",
            }
            ],
            amount: [
            {
                name: "sthone",
                id: "twoone",
            },
            {
                name: "sthone",
                id: "twotwo",
            },
            {
                name: "sthone",
                id: "twothree",
            }
        ]
            }
        ]
    }
        
    ]
const oneone = document.getElementById("oneone");
const twoone = document.getElementById("twoone");
const onetwo = document.getElementById("onetwo");
const twotwo = document.getElementById("twotwo");
const onethree = document.getElementById("onethree");
const twothree = document.getElementById("twothree");
function updateValues(){
    if(type == "proportionality"){
        table.innerHTML = `
            <tr>
            <td>Sonstiges</td>
            <td>Anzahl</td>
        </tr>
        <tr>
            <td><input id="oneone" type="text" value=""></td>
            <td><input id="twoone" type="text" value=""></td>
        </tr>
        <tr>
            <td id="onetwo"></td>
            <td id="twotwo">1</td>
        </tr>
        <tr>
            <td id="onethree"></td>
            <td><input id="twothree" type="text" value=""></td>
        </tr>
        `;
        if(oneone.value !== "" || twoone.value !== "" || twothree.value !== ""){
            computefunction.disabled = false;
        }else{
            computefunction.disabled = true;
        }
    }else{
        if(seconarytype == "percentage"){
            table.innerHTML = `
            <tr>
            <td>W</td>
            <td>%</td>
        </tr>
        <tr>
            <td><input id="oneone" type="text" value=""></td>
            <td id="twoone">100</td>
        </tr>
        <tr>
            <td id="onetwo"></td>
            <td id="twotwo">1</td>
        </tr>
        <tr>
            <td><input id="onethree" type="text" value=""></td>
            <td id="twothree"></td>
        </tr>
        `;
        if(oneone.value !== "" || onethree.value !== ""){
            computefunction.disabled = false;
        }else{
            computefunction.disabled = true;
        }
        }else{
            if(seconarytype == "percentagevalue"){
            table.innerHTML = `
            <tr>
            <td>W</td>
            <td>%</td>
        </tr>
        <tr>
            <td><input id="oneone" type="text" value=""></td>
            <td id="twoone">100</td>
        </tr>
        <tr>
            <td id="onetwo"></td>
            <td id="twotwo">1</td>
        </tr>
        <tr>
            <td id="onethree"></td>
            <td><input id="twothree" type="text" value=""></td>
        </tr>
        `;
        if(oneone.value !== "" || twothree.value !== ""){
            computefunction.disabled = false;
        }else{
            computefunction.disabled = true;
        }
        }else{
            if(seconarytype == "basevalue"){
            table.innerHTML = `
            <tr>
            <td>W</td>
            <td>%</td>
        </tr>
        <tr>
            <td><input id="oneone" type="text" value=""></td>
            <td><input id="twoone" type="text" value=""></td>
        </tr>
        <tr>
            <td id="onetwo"></td>
            <td id="twotwo">1</td>
        </tr>
        <tr>
            <td id="onethree"></td>
            <td id="twothree">100</td>
        </tr>
        `; 
        if(oneone.value !== "" || twoone.value !== ""){
            computefunction.disabled = false;
        }else{
            computefunction.disabled = true;
        }
        }
        }
        }
    }
        
}
function compute(){
    if(type == "proportionality"){
        
        if(seconarytype == "proportional"){
            let sthone = document.getElementById(proportional[0].proportional[0].sth[0].id).value;
            let amountone = document.getElementById(proportional[0].proportional[0].amount[0].id).value;
            let amountthree = document.getElementById(proportional[0].proportional[0].amount[2].id).value;
            let sthtwo = sthone / amountone;
            let sththree = sthtwo * amountthree;
            let displaysthtwo = Math.floor(sthtwo * 100) / 100;
            let displaysththree = Math.floor(sththree * 100) / 100;
            document.getElementById(proportional[0].proportional[0].sth[1].id).textContent = displaysthtwo;
            document.getElementById(proportional[0].proportional[0].sth[2].id).textContent = displaysththree;
        }else{
            if(seconarytype == "antiproportional"){
            let sthone = document.getElementById(proportional[0].proportional[0].sth[0].id).value;
            let amountone = document.getElementById(proportional[0].proportional[0].amount[0].id).value;
            let amountthree = document.getElementById(proportional[0].proportional[0].amount[2].id).value;
            let sthtwo = sthone * amountone;
            let sththree = sthtwo / amountthree;
            let displaysthtwo = Math.floor(sthtwo * 100) / 100;
            let displaysththree = Math.floor(sththree * 100) / 100;
            document.getElementById(proportional[0].proportional[0].sth[1].id).textContent = displaysthtwo;
            document.getElementById(proportional[0].proportional[0].sth[2].id).textContent = displaysththree;
        }
        }
        
        
    }else{
        if(type == "percentone"){
            
            if(seconarytype == "percentage"){
                
            let wone = document.getElementById("oneone").value;
            let wthree = document.getElementById("onethree").value;
            let wtwo = wone / 100;
            let pthree = wthree / wtwo;
            let displaywtwo = Math.floor(wtwo * 100) / 100;
            let displaypthree = Math.floor(pthree * 100) / 100;
            document.getElementById("onetwo").textContent = displaywtwo;
            document.getElementById("twothree").textContent = displaypthree;
        }else{
            if(seconarytype == "percentagevalue"){
                
            let wone = document.getElementById("oneone").value;
            let pthree = document.getElementById("twothree").value;
            let wtwo = wone / 100;
            let wthree = wtwo * pthree;
            let displaywtwo = Math.floor(wtwo * 100) / 100;
            let displaywthree = Math.floor(wthree * 100) / 100;
            document.getElementById("onetwo").textContent = displaywtwo;
            document.getElementById("onethree").textContent = displaywthree;
        }
        }
        }else{
            if(type == "percenttwo"){
                
            if(seconarytype == "basevalue"){
            let wone = document.getElementById("oneone").value;
            let pone = document.getElementById("twoone").value;
            let wtwo = wone / pone;
            let wthree = wtwo * 100;
            let displaywtwo = Math.floor(wtwo * 100) / 100;
            let displaywthree = Math.floor(wthree * 100) / 100;
            document.getElementById("onetwo").textContent = displaywtwo;
            document.getElementById("onethree").textContent = displaywthree;
        }
        }
    }
}
}
function functionproportional(){
    type = "proportionality";
    seconarytype = "proportional";
    updateValues();
}
function functionantiproportional(){
    type = "proportionality";
    seconarytype = "antiproportional";
    updateValues();
}
function functionpercentage(){
    type = "percentone";
    seconarytype = "percentage";
    updateValues();
}
function functionpercentagevalue(){
    type = "percentone";
    seconarytype = "percentagevalue";
    updateValues();
}
function functionbasevalue(){
    type = "percenttwo";
    seconarytype = "basevalue";
    updateValues();
}
updateValues();
