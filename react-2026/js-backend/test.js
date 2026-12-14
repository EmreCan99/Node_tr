// test.js for the ai API call
// node --env-file=.env test.js

let messages = []

messages.push({
        role: "user",
        content: "Reply with a short hello for connection check!"
      })

const firstResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    model: "openrouter/free", // Or a specific free ID like "nvidia/nemotron-3.5-lightning:free"
    messages
  })
});

const data = await firstResponse.json(); // Body arrives & parses): The actual text payload finishes downloading over the network and gets converted from raw JSON text

if (!firstResponse.ok) {
  console.error("Error:", data);
} else {
  const reply = data.choices[0].message
  console.log("Model used: ", data.model);
  console.log("First Reply: ", data.choices[0].message.content);

  // Save the response to messages array
  messages.push({
    role: reply.role,
    content: reply.content
  })
  console.log("messages array: ", messages)
}

