<script setup lang="ts">
import { AError, AErrorCode } from '~/data/astro/core/AError'

// consent page of the OAuth flow of MCP clients, api-central's /oauth/authorize redirects here
definePageMeta({
  middleware: 'auth',
})

const { t } = useI18n()
const route = useRoute()
const { $astroApiClient } = useNuxtApp()

useHead(() => ({
  title: t('meta.page_title', { page: t('meta.authorize.title') }),
}))

const request_id =
  typeof route.query.request_id === 'string' ? route.query.request_id : ''

const {
  data: request,
  error,
  isPending: is_pending,
} = useQuery({
  queryKey: ['mcp_auth_request', request_id],
  queryFn: () => $astroApiClient.get_mcp_auth_request(request_id),
  enabled: request_id !== '',
  retry: false,
})

const error_message = computed(() => {
  if (request_id === '') return t('authorize.not_found')
  if (!error.value) return null
  if (error.value instanceof AError) {
    if (error.value.code === AErrorCode.NOT_FOUND)
      return t('authorize.not_found')
    if (error.value.code === AErrorCode.UNAUTHORIZED)
      return t('authorize.other_account')
  }
  return t('common.error_generic')
})

const asks_write = computed(
  () => request.value?.scopes.includes('guilds:write') ?? false,
)
const access = ref<'write' | 'read'>('write')

const answering = ref<'approve' | 'deny' | null>(null)
const answer_failed = ref(false)

const answer = async (approve: boolean) => {
  answering.value = approve ? 'approve' : 'deny'
  answer_failed.value = false
  try {
    const { redirect_url } = await $astroApiClient.answer_mcp_auth_request(
      request_id,
      approve,
      approve && asks_write.value && access.value === 'read'
        ? ['guilds:read']
        : null,
    )
    // the buttons stay disabled while the browser leaves for the client, the request can be answered once
    await navigateTo(redirect_url, { external: true })
  } catch {
    answer_failed.value = true
    answering.value = null
  }
}
</script>

<template>
  <div class="container mt-16 flex flex-col items-center px-4">
    <!-- the server can render another state of the query than the browser, and hydration would keep its classes -->
    <ClientOnly>
      <template #fallback>
        <IconLoading />
      </template>
      <div v-if="request_id !== '' && is_pending" class="flex justify-center">
        <IconLoading />
      </div>
      <div
        v-else-if="error_message"
        class="bordered-destructive text-destructive flex w-full max-w-lg justify-center rounded-md p-4 text-center"
      >
        {{ error_message }}
      </div>
      <div
        v-else-if="request"
        class="group-setting flex w-full max-w-lg flex-col gap-4"
      >
        <div class="flex flex-col gap-1">
          <span class="text-xl font-semibold">{{
            $t('authorize.title', { name: request.client_name })
          }}</span>
          <span class="text-secondary text-sm">{{
            $t('authorize.subtitle')
          }}</span>
          <div>
            <Badge>{{
              $t('authorize.client_from', { host: request.client_host })
            }}</Badge>
          </div>
        </div>

        <template v-if="asks_write">
          <span>{{ $t('authorize.write_description') }}</span>
          <RadioGroup v-model="access" class="flex flex-col gap-2">
            <div class="flex items-center gap-2">
              <RadioGroupItem id="access-write" value="write" />
              <Label for="access-write">{{
                $t('authorize.access_write')
              }}</Label>
            </div>
            <div class="flex items-center gap-2">
              <RadioGroupItem id="access-read" value="read" />
              <Label for="access-read">{{ $t('authorize.access_read') }}</Label>
            </div>
          </RadioGroup>
        </template>
        <span v-else>{{ $t('authorize.read_description') }}</span>

        <span class="text-secondary text-sm">{{
          $t('authorize.trust_warning')
        }}</span>

        <span v-if="answer_failed" class="text-destructive text-sm">{{
          $t('authorize.answer_error')
        }}</span>

        <div class="flex flex-wrap justify-end gap-2">
          <ButtonSecondary
            :disabled="answering !== null"
            @click="answer(false)"
          >
            {{ $t('authorize.deny') }}
          </ButtonSecondary>
          <Button
            :loading="answering === 'approve'"
            :disabled="answering !== null"
            @click="answer(true)"
          >
            {{ $t('authorize.allow') }}
          </Button>
        </div>
      </div>
    </ClientOnly>
  </div>
</template>
