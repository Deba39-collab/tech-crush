// lenght of a string
let stringText = "this is a class on string methods"
console.log(stringText.length)

let capitalLetter = stringText.toUpperCase()
let smallLetter = stringText.toLowerCase()
console.log(capitalLetter)
console.log(smallLetter)

let str = "  Hello, World  "
let Trimmedstr = str.trim()
let frontTrimmedstr = str.trimStart()
let endTrimmedstr = str.trimEnd()
console.log(Trimmedstr)
console.log(frontTrimmedstr)
console.log(endTrimmedstr)

let signupName = " Deba"
let signinName = "Deba"
if((signupName.trim()) === signinName){
    console.log("Welcome back, Deba")
}else{
    console.log("Invalid login information")
}

// indexOf and includes
let userEmail = "deba123@techcrush.com"
let emailIndex = userEmail.indexOf("@")
console.log(emailIndex)

let emailContainAt = userEmail.includes("@")
console.log(emailContainAt)


// startWith and endWith
let userName = "techcrush Deba 6"
let start = userName.startsWith("techcrush")
console.log(start)

let end = userName.endsWith("6")
console.log(end)

// slice and substring
let testString = "my name is Deba"
let slicedString = testString.slice(0,10)
let substringString = testString.substring(0,10)
console.log(slicedString)
console.log(substringString) 

// replace and replace all
let text = "Deba is a techie. Deba loves coding and Deba loves teaching"
let replacedText = text.replace("Deba","He")
let replacedAllText = text.replaceAll("Deba","He")
console.log(replacedText)
console.log(replacedAllText)

// class work
const msg = "  Hello,  WORLD  "
let TrimmedMsg = msg.trim()
let startMsg = msg.startsWith("Hello")
let endMsg = msg.endsWith("WORLD")
let smallMsg = msg.toLocaleLowerCase()
let position = msg.indexOf("WORLD")
let replaceMsg = msg.replace("WORLD", "NIGERIA")
console.log(TrimmedMsg)
console.log(startMsg)
console.log(endMsg)
console.log(smallMsg)
console.log(position)
console.log(replaceMsg)

// split
const sentence = "LANGUAGES: Javascript, Python, Java, C++"
let splitSentence = sentence.split(",")
console.log(splitSentence)

let example = "she is a girl, she is a teacher, she is eating"
let splitExample = example.split("she")
console.log(splitExample)
console.log(example.split(","))