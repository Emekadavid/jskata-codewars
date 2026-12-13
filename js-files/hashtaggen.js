function generateHashtag (str) {
    if(typeof str !== "string" || 
        str.trim().toLowerCase().length === 0) return false;
    
    
    // break into words
    const wordArray = str.trim().split(/\s+/);
    let newStr = "#";
    for(const word of wordArray){
        //cap first letter of every word
        let recentWord = "";
        recentWord = word[0].toUpperCase() + word.slice(1).toLowerCase();
        newStr += recentWord;
    }
    if(newStr.length > 140) return false;
    return newStr;
}
