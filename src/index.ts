import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say, client }) => {
        if (event.channel === process.env.CHANNEL_ID) {
        const msg = await say(`welcome <@${event.user}> to our cozy planet!! :cat-heart:\n<@U07F6FMJ97U> get over here!!!`);
        
        if (!msg.ts) {
            throw new Error('Missing message timestamp');
        }

        await client.reactions.add({
            channel: event.channel,
            timestamp: msg.ts,
            name: "yayayayayay",
        });
        }
    });

    app.message('stelle', async ({ message, client, logger }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        if (!message.user) {
            throw new Error('No message user');
        }
        if (message.user === "U07F6FMJ97U") {
            try {
                await client.chat.postEphemeral({
                channel: message.channel,
                user: message.user,
                text: 'hey stelle!! do you want to send a message for people to thread on?',
                blocks: [
                    {
                    type: 'section',
                    text: {
                        type: 'mrkdwn',
                        text: 'hey!! do you want to send a message for people to thread on?',
                    },
                    },
                    {
                    type: 'actions',
                    elements: [
                        {
                            "type": "button",
                            "text": {
                                "type": "plain_text",
                                "text": "🧵 send it!",
                                "emoji": true
                            },
                            "style": "primary",
                            "value": "send",
                            "action_id": "send_thread_action"
                        },
                        {
                            "type": "button",
                            "text": {
                                "type": "plain_text",
                                "text": "not today",
                                "emoji": false
                            },
                            "style": "danger",
                            "value": "cancel",
                            "action_id": "cancel_thread_action"
                        },
                    ]
                    },
                ],
                });
            } catch (error) {
                logger.error(error);
            }
        }
    }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();