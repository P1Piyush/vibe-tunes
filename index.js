#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const chalk = require('chalk');
const inquirer = require('inquirer');

async function run() {
    console.log(chalk.magenta.bold('\n🎵 Vibe-Tunes: Terminal Music Player\n'));

    const musicDir = path.join(process.env.HOME, 'Music');
    if (!fs.existsSync(musicDir)) {
        console.log(chalk.red('❌ Music directory not found at ~/Music'));
        process.exit(1);
    }

    const files = fs.readdirSync(musicDir).filter(f => f.endsWith('.mp3') || f.endsWith('.m4a') || f.endsWith('.wav'));

    if (files.length === 0) {
        console.log(chalk.yellow('⚠️ No music files found in ~/Music. Add some MP3s!'));
        process.exit(0);
    }

    const { song } = await inquirer.prompt([
        {
            type: 'list',
            name: 'song',
            message: 'Select a song to play:',
            choices: files
        }
    ]);

    console.log(chalk.green(`\n▶️  Playing: ${song}`));
    console.log(chalk.dim('Press Ctrl+C to stop.\n'));

    const player = exec(`afplay "${path.join(musicDir, song)}"`);
    
    player.on('exit', () => {
        console.log(chalk.cyan('\n🏁 Finished playing.'));
        process.exit(0);
    });

    process.on('SIGINT', () => {
        player.kill();
        console.log(chalk.yellow('\n🛑 Player stopped.'));
        process.exit(0);
    });
}

run();