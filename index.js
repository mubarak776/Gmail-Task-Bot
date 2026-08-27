const { Telegraf, Markup } = require('telegraf');

const bot = new Telegraf('8826604006:AAE9vYYkACkXytAMVm6FyGUhYZ9QxXPKQ9E');

bot.start((ctx) => {
    return ctx.reply('Select an action from the menu list', 
        Markup.keyboard([
            ['➕ Register a new Gmail', '💼 My accounts'],
            ['💰 Balance', '👥 My referrals'],
            ['⚙️ Settings', '❓ Help']
        ]).resize()
    );
});

bot.hears('➕ Register a new Gmail', (ctx) => {
    const fakeData = `Register Gmail account using the specified data and get from 0.15$ (~ 18.43 BDT) to 0.23$ (~ 28.26 BDT)\n\nFirst name: Melvin\nLast name: (x)\nEmail: okirarici077@gmail.com\nPassword: qcvYwQxTfIy0BKT\nYear of birth: 2000\n\n⚠️ Be sure to use the specified data, otherwise the account will not be paid.`;
    
    ctx.reply(fakeData, Markup.inlineKeyboard([
        [Markup.button.callback('✅ Done', 'task_done')],
        [Markup.button.callback('❌ Cancel registration', 'task_cancel')],
        [Markup.button.callback('❓ How to create account', 'help_create')]
    ]));
});

bot.hears('💰 Balance', (ctx) => {
    ctx.reply('Balance: 0$ (~ 0 BDT)\nHold: 0$ (~ 0 BDT)');
});

bot.hears('💼 My accounts', (ctx) => {
    ctx.reply('📊 Your registered accounts:\n\nNo accounts found yet.');
});

bot.hears('👥 My referrals', (ctx) => {
    ctx.reply('🔗 Your referral link:\nhttps://t.me/GmailTaskBD_bot?start=ref123456');
});

bot.launch();
console.log('Bot is running successfully...');
             
