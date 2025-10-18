export function getInitials(fullName){
    const names = fullName.split("");

    const initals = names.slice(0, 2).map((name)=> name[0].toUpperCase());

    const intialsStr = initals.join("");
    
    return intialsStr;
}