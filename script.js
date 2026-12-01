const grid = document.getElementById("sudoku-grid");

const message = document.getElementById("message");

// Sudoku Board

const originalBoard = [

[5,3,0,0,7,0,0,0,0],

[6,0,0,1,9,5,0,0,0],

[0,9,8,0,0,0,0,6,0],


[8,0,0,0,6,0,0,0,3],

[4,0,0,8,0,3,0,0,1],

[7,0,0,0,2,0,0,0,6],


[0,6,0,0,0,0,2,8,0],

[0,0,0,4,1,9,0,0,5],

[0,0,0,0,8,0,0,7,9]

];

// Copy Board

let board = JSON.parse(JSON.stringify(originalBoard));

// Create Sudoku Cells

function createGrid(){
    grid.innerHTML="";

    for(let row=0; row<9; row++){
        for(let col=0; col<9; col++){
            let input=document.createElement("input");
            input.classList.add("cell");

            input.maxLength=1;
            input.dataset.row=row;
            input.dataset.col=col;

            if(board[row][col] !==0){
                input.value=board[row][col];
                input.disabled=true;
                input.classList.add("fixed");
            }
            input.addEventListener("input",function(){
               validateInput(input);
            });
            grid.appendChild(input);
        }
    }
}
createGrid();

// Validation
function validateInput(cell){
    let row=Number(cell.dataset.row);
    let col=Number(cell.dataset.col);
    let value=Number(cell.value);
    if(value<1 || value>9){
        cell.value="";
        return;
    }
    board[row][col]=value;
    if(!isValid(board,row,col,value)){
        cell.classList.add("error");
        message.innerHTML="Invalid Number! Sudoku Rule Broken";
        message.style.color="red";
    }
    else{
        cell.classList.remove("error");
        message.innerHTML="";
    }
}




// Check Sudoku Rules
function isValid(board,row,col,num){
// Check Row
for(let i=0;i<9;i++){
    if(i!==col && board[row][i]===num)
        return false;
}

// Check Column
for(let i=0;i<9;i++){
    if(i!==row && board[i][col]===num)
        return false;
}



// Check 3x3 Box

let boxRow=Math.floor(row/3)*3;

let boxCol=Math.floor(col/3)*3;
for(let r=boxRow;r<boxRow+3;r++){
    for(let c=boxCol;c<boxCol+3;c++){
        if((r!==row || c!==col) && board[r][c]===num)
            return false;
    }
}
return true;
}

// Find Empty Cell
function findEmpty(){
    for(let row=0;row<9;row++){
        for(let col=0;col<9;col++){
            if(board[row][col]===0)
                return [row,col];
        }
    }
    return null;
}

// Backtracking Solver
function solveSudoku(){
let empty=findEmpty();
if(!empty)
    return true;
let row=empty[0];
let col=empty[1];
for(let num=1;num<=9;num++){
    if(isValid(board,row,col,num)){
        board[row][col]=num;
        if(solveSudoku())
            return true;
        board[row][col]=0;
    }
}
return false;
}

// Display Solution
function updateGrid(){
let cells=document.querySelectorAll(".cell");
cells.forEach(cell=>{
let row=cell.dataset.row;
let col=cell.dataset.col;
cell.value=board[row][col];
});
}




// Solve Button
document.getElementById("solveBtn")
.addEventListener("click",()=>{
if(solveSudoku()){
    updateGrid();
    message.innerHTML="Sudoku Solved Successfully";
    message.style.color="green";
}
});



// Reset Button
document.getElementById("resetBtn")
.addEventListener("click",()=>{
board=JSON.parse(JSON.stringify(originalBoard));
message.innerHTML="";
createGrid();
});

