export default function useInvite() {
  const { $astroApiClient } = useNuxtApp()
  return {
    invite_from: (source: string) =>
      $astroApiClient.loginViaDiscord('/guilds/{guild_id}', true, null, source),
    invite_to_guild: (guildId: string, source: string = 'dashboard-guild') =>
      $astroApiClient.loginViaDiscord(
        `/guilds/${guildId}`,
        true,
        guildId,
        source,
      ),
  }
}
