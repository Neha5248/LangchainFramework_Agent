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

const getTime = tool((input) => {

    return `The current time in ${input.city} is ${new Date().toLocaleTimeString("en-US", { timeZone: "America/New_York" })}`; 
},
{ name : "get_time",
  description : "get the current time for a given city",
  schema : z.object({
    city : z.string()
  }

  )
}

);

const agent = createAgent(
    {model : "ollama:llama3.1",
     tools : [getWeather, getTime]   
    }
);

const response = await agent.invoke({
//messages : [{role : "user", content : "what is the sum of 2+2"}]
//messages : [{role : "user" , content : "What is the weather in New York?"}],
//messages : [{role : "user" , content : "What is the current time in New York?"}]
messages : [{role : "user" , content : "What is the weather and current time in New York?"}]

});

//console.log(response);
const longMessage = response.messages[response.messages.length-1].content
console.log(longMessage);



