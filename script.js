let a = ["","","","","","","","",""];
let u = 0, ai = 0;
let over = false;


let win = [
[0,1,2], [3,4,5], [6,7,8],
[0,3,6], [1,4,7], [2,5,8],
[0,4,8], [2,4,6]
];


function play(n) {
    if(a[n] != "" || over) return;


    a[n] = "X";
    show();


    if(check()) return;


    let empty = [];


    for(let i=0; i<9; i++) {
        if(a[i] == "") empty.push(i);
    }


    if(empty.length > 0) {
        let r = Math.floor(Math.random() * empty.length);
        a[empty[r]] = "O";
    }


    show();
    check();
}


function show() {
    let b = document.querySelectorAll(".game button");


    for(let i=0; i<9; i++) {
        b[i].innerText = a[i];
    }
}


function check() {
    for(let i=0; i<win.length; i++) {
        let x = win[i];


        if(a[x[0]] != "" && a[x[0]] == a[x[1]] &&
           a[x[1]] == a[x[2]]) {


            over = true;


            if(a[x[0]] == "X") {
                u++;
                document.getElementById("msg").innerText = "You Win!";
            } else {
                ai++;
                document.getElementById("msg").innerText = "AI Wins!";
            }


            document.getElementById("user").innerText = u;
            document.getElementById("ai").innerText = ai;


            return true;
        }
    }


    if(!a.includes("")) {
        over = true;
        document.getElementById("msg").innerText = "Match Draw!";
        return true;
    }


    document.getElementById("msg").innerText = "Your Turn (X)";
    return false;
}


function reset() {
    a = ["","","","","","","","",""];
    over = false;
    show();


    document.getElementById("msg").innerText = "Your Turn (X)";
}