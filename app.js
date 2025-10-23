var count = 1;
for(var i=1; i<4; i++){
    var num = "";
    for(var j=0; j<3; j++){
        num += count;
        if(count === 7){
            num += " ";
        }
        count++;
    }
    document.write(num + "<br>");
}