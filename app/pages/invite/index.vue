<script lang="ts" setup>
import { RouterQueryKeys } from '~/constants/RouterQueryKeys'

const route = useRoute()
const src = route.query.src
const source = typeof src === 'string' && src !== '' ? src : 'unknown'
const guild_id = route.query[RouterQueryKeys.GUILD_ID]

onMounted(() => {
  if (typeof guild_id === 'string' && /^\d{15,25}$/.test(guild_id))
    useInvite().invite_to_guild(guild_id, source)
  else useInvite().invite_from(source)
})

const { t } = useI18n()

useHead(() => ({
  title: t('meta.invite.title'),
  meta: [
    {
      name: 'description',
      content: t('meta.invite.description'),
    },
    {
      property: 'og:title',
      content: t('meta.invite.title'),
    },
    {
      property: 'og:description',
      content: t('meta.invite.description'),
    },
    { property: 'og:url', content: 'https://astro-bot.space/invite' },
  ],
}))
</script>

<template>
  <div />
</template>
