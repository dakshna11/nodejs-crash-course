//import fs from 'fs';
import fs from 'fs/promises';

// readFile - callback

// fs.readFile('./test.txt', 'utf-8', (err, data) =>{
//     if(err) throw err;
//     console.log(data)
// })

// readFile - Synchronous version
// const data = fs.readFileSync('./test.txt', 'utf-8')
// console.log(data);

// readFile - Promise .then

// fs.readFile('./test.txt', 'utf-8')
//     .then((data) => console.log(data))
//     .catch((err) => console.log("Error occured",err))

// readFile - async/await
const readFile = async () => {
    try{
        const data = await fs.readFile('./test.txt', 'utf-8');
        console.log(data);
    }
    catch(error){
        console.log("Error occured",error)
    }
}


//writeFile
const writeFile = async () => {
    try{
        await fs.writeFile('./test.txt', "Hello, this is written using");
        console.log("File written");
    }
    catch (error){
        console.log("Error occured");
    }
}

const appendFile = async () => {
    try{
        await fs.appendFile('./test.txt', "\nAppended text");
        console.log("File appended");
    }
    catch (error){
        console.log("Error occured");
    }
}


writeFile();
appendFile();
readFile();