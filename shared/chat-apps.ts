// What the Chat apps settings (Discord, Slack and Matrix) tell the person to set up in the other service: shared by the page,
// which shows it, and the server, which builds the invitation from it (server/chatapps).

/** Discord permissions the bot needs: View Channels, Send Messages and Read Message History. */
export const DISCORD_PERMISSIONS = 1024 + 2048 + 65536;

/** The link that adds a Discord application's bot to a server of the person's own. */
export const discordInvite = (applicationId: string) =>
  `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(applicationId)}&scope=${encodeURIComponent('bot applications.commands')}&permissions=${DISCORD_PERMISSIONS}`;

/**
 * The Slack app as a manifest (Create New App → From a manifest): Socket Mode, so no address on the internet; direct
 * messages and mentions in channels as events; buttons as interactivity; the /hydor command; and the scopes it needs
 * (files:read for what people send beside words).
 */
export const SLACK_MANIFEST = {
  display_information: { name: 'Hydor', description: 'Your Hydor agents, in Slack' },
  features: {
    app_home: { home_tab_enabled: false, messages_tab_enabled: true, messages_tab_read_only_enabled: false },
    bot_user: { display_name: 'Hydor', always_online: true },
    slash_commands: [{ command: '/hydor', description: 'Steer your agents', usage_hint: 'new | as <agent> | agents | sessions | stop | status | help', should_escape: false }],
  },
  // files:read: the files, pictures and audio clips people send the app (without it, words still come through).
  oauth_config: { scopes: { bot: ['app_mentions:read', 'chat:write', 'commands', 'files:read', 'im:history', 'reactions:write', 'users:read'] } },
  settings: {
    event_subscriptions: { bot_events: ['app_mention', 'message.im'] },
    interactivity: { is_enabled: true },
    org_deploy_enabled: false,
    socket_mode_enabled: true,
    token_rotation_enabled: false,
  },
};
export const slackManifest = () => JSON.stringify(SLACK_MANIFEST, null, 2);

/**
 * The command that signs a Matrix user in once and answers with an access token (Settings → Chat apps → Matrix shows
 * it to copy): the user name and password are for the person to fill in, in their own terminal.
 */
export const matrixLoginCommand = (homeserver: string) =>
  `curl -s -X POST '${(homeserver.trim().replace(/\/+$/, '') || 'https://matrix.example.com').replace(/'/g, '')}/_matrix/client/v3/login' -H 'Content-Type: application/json' -d '{"type":"m.login.password","identifier":{"type":"m.id.user","user":"hydor"},"password":"PASSWORD","initial_device_display_name":"Hydor"}'`;
