function Palindrome(str){
    var input=str.replace(/[^A-Z0-9]/ig,"").toLowerCase();
    var rev=input.split('').reverse().join('');
    if (input==rev)
    {
        document.write("<div>"+str+" is a palindrome. "+"<div>");
    }
    else
    {
        document.write("<div>"+str+ " is not a palindrome. " + "<div>");
    }
}
Palindrome("racecar")