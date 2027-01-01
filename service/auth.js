let hashmap = new Map();

function setuid(sessionid,user){
    hashmap.set(sessionid,user);
}

function getuid(sessionid){
    return hashmap.get(sessionid);
}

module.exports = {setuid,getuid};