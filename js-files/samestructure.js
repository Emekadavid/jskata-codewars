Array.prototype.sameStructureAs = function(other){
    // comparing both arrays
    const thisArr = Array.isArray(this);
    const otherArr = Array.isArray(other);
    let compareElements = false; // not a parameter because required so by kata.

    if(!thisArr && !otherArr){
        return compareElements ? Object.is(this, other) : true;
    }

    if(thisArr !== otherArr ||
        this.length !== other.length 
    ) return false;

    // Compare elements at matching positions.
    for(let i=0; i<this.length; i++){
        // Matching elements must have the same nesting; recurse into nested arrays.
        if (Array.isArray(this[i]) !== Array.isArray(other[i]) ||
        (Array.isArray(this[i]) && !this[i].sameStructureAs(other[i], { compareElements }))) return false;
    }
    return true;
}

console.log([1,[ 1, 1 ]].sameStructureAs([2,[2]]));