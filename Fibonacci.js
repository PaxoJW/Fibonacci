const fibs = function(n) {
    let seq = []; //This is te starting sequence no matter what
    for (let i = 0; i < n; i ++) {
        if (i === 0) {
            seq[0] = 0;
            console.log("0 added", seq);
        }
        else if (i === 1) {
            seq[1] = 1;
            console.log("1 added", seq);
        }
        else seq[i] = (seq[i - 1] + seq[i - 2]); 
    }
    return seq;
}


const fibsRec = function(n) {
    const arr = [0, 1];

    const rec = function(i) {
        if (i === 0) return 0;
        if (i === 1) return 1;

        arr[i] = rec(i - 1) + rec(i - 2);
        
        return arr[i];
    }
    
    rec(n - 1);

    return arr;
}