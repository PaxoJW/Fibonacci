function mergeSort(arr) {
    const n = arr.length;
    
    //when there is only one number in the array, that array must be sorted
    if (n <= 1) {
        return arr;
    }

    const hn = Math.floor(n/2);

    const leftArr = arr.slice(0, hn); //hn non compreso
    const rightArr = arr.slice(hn); //fino alla fine
    
    const lSorted = mergeSort(leftArr);
    const rSorted = mergeSort(rightArr);

    const sorted = [];

    while (rSorted.length && lSorted.length) {
        if (rSorted[0] < lSorted[0]) {
            sorted.push(rSorted.shift()); //use shift to remove the element from thhe rSorted array otherwise the while loop runs forever
        }
        else {
            sorted.push(lSorted.shift());
        }
    }
    
    return sorted.concat(lSorted,rSorted);
}


console.log(mergeSort([5, 3, 8, 1, 2, 9, 1, 5, 6, 7, 3, 0, 4]));