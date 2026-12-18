import { App } from "@slack/bolt";
import  { config } from "dotenv";

config();

const app =new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

const DRINKS =[
    "🍵 Iced Matcha Latte with Oat Milk",
    "🫖 Masala Chai",
    "🧋 Boba Milk Tea",
    "🍋 Lemon Green Tea",
    "🍫 Hot Cocoa"
] as const;

const FORTUNES=[
    "Today is a great day to ship a project.",
    "Beware of missing semicolons.",
    "Your code will compile with 0 errors (probably).",
    "A bug would be caught by you today.",
    "Someone in this channel would build something really cool."
] as const;

function Random(items: readonly string[]): string {
    return items[(Math.random()*items.length)] ?? items[0];
}

(async() => {
    app.event('member_joined_channel', async ({event,say,client})=>{
        if (event.channel === process.env.CHANNEL_ID){
            const res =await say({text:`Welcome to the cafe, <@${event.user}>`,
            blocks:[
                {
                    type:"section",
                    text:{
                        type:"mrkdwn",
                        text: `Welcome to the cafe, <@${event.user}>! Make yourself at home. Try typing \`menu\`,\`matcha\` or \`chai\` or grab something else below:`
                    }
                },{
                    type: "actions",
                    elements:[
                        {
                            type:"button",
                            text: { type:"plain_text",text:"🍵 Order a drink",emoji:true},
                            action_id:"order_drink",
                            style:"primary"
                        },
                        {
                            type:"button",
                            text: { type:"plain_text",text:"🥠 Fortune Cookie",emoji:true},
                            action_id:"fortune_cookie"
                        }
                    ]
                }
            ]});
            if (res.ts) {
                for (const emoji of ["tea","sparkles"]){
                    await client.reactions.add({
                        channel: event.channel,
                        timestamp:res.ts,
                        name:emoji
                    });
                }
            }
        }
    });


    app.action('order_drink',async({ack,body,say})=>{
        await ack();
        const userId='user' in body && body.user?.id ? body.user.id:"friend";
        await say(`Coming right up for <@${userId}>~ here's your *{pickRandom(DRINKS)}`);

    });

    app.action('fortune_cookie',async({ack,body,say})=>{
        await ack();
        const userId='user' in body && body.user?.id ? body.user.id:"friend";
        await say(`🥠 <@${userId}> just opened a fortune cookie~:\n> _"${pickRandom(FORTUNES)}"_`);

    });


    app.message(/\bmatcha\b/i, async ({ message, say }) => {
        if (message.channel === process.env.CHANNEL_ID && !("subtype" in message && message.subtype)) {
            const userId = "user" in message && message.user ? `<@${message.user}>` : "friend";
            await say(`🍵 Freshly whisked matcha coming right up for ${userId}!`);
        }
    });

    app.message(/\b(chai|coffee)\b/i, async ({ message, say }) => {
        if (message.channel === process.env.CHANNEL_ID && !("subtype" in message && message.subtype)) {
            const userId = "user" in message && message.user ? `<@${message.user}>` : "friend";
            await say(`☕ One hot cup coming right up for ${userId}!`);
        }

    app.message(/\b(menu|vibe)\b/i, async ({ message, say }) => {
        if (message.channel === process.env.CHANNEL_ID && !("subtype" in message && message.subtype)) {
            const userId = "user" in message && message.user ? `<@${message.user}>` : "friend";
            await say(`📋 Matcha's Cafe Menu\n. Say \`matcha\`,\`chai\` or \`coffee\` for a cup. Click the buttons on the welcome message to Order a drink or open a Fortune cookie`);
        }
    });
    });




    await app.start(process.env.PORT || 3000);

    app.logger.info('Your slack bot is running!');
})();