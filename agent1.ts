import { createAgent, tool } from "langchain";
import "dotenv/config"
import z from "zod";


const getWeather = tool( (input) =>{
    //by getting weather
    return `Its always sunny in ${input.city}`; 
},
    {name : "get_weather",
    description: "get the weather for given city",
    schema : z.object({
        city : z.string()
    })

    }
);
const agent = createAgent(
    {model : "ollama:llama3.1",
     tools : [getWeather]   
    }
);

const response = await agent.invoke({
//messages : [{role : "user", content : "what is the sum of 2+2"}]
messages : [{role : "user" , content : "What is the weather in newyork"}]
});

//console.log(response);
const longMessage = response.messages[response.messages.length-1].content
console.log(longMessage);



