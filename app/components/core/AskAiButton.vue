<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import { ArrowUpRight, ChevronDown, Copy } from 'lucide-vue-next'
import { useToast } from '~/components/ui/toast'
import { IconChatGPT, IconClaude } from '#components'

const props = withDefaults(
  defineProps<{
    prompt: string
    label: string
    align?: 'start' | 'center' | 'end'
    class?: HTMLAttributes['class']
  }>(),
  { align: 'end', class: undefined },
)

const { copy } = useClipboard({ legacy: true })
const { toast } = useToast()
const { t } = useI18n()

const copy_prompt = async () => {
  await copy(props.prompt)
  toast({ description: t('ask_ai.copied') })
}

const ai_links = computed(() => {
  const q = encodeURIComponent(props.prompt)
  return [
    { key: 'claude', icon: IconClaude, url: `https://claude.ai/new?q=${q}` },
    {
      key: 'chatgpt',
      icon: IconChatGPT,
      url: `https://chatgpt.com/?hints=search&q=${q}`,
    },
  ]
})
</script>

<template>
  <DropdownMenu :modal="false">
    <DropdownMenuTrigger
      :class="
        cn(
          'group button-secondary justify-center gap-2 px-4 py-2 focus-visible:ring-2 focus-visible:ring-foreground-link focus-visible:outline-none',
          props.class,
        )
      "
    >
      {{ label }}
      <ChevronDown
        class="size-[1em] shrink-0 transition-transform duration-150 group-data-[state=open]:rotate-180"
      />
    </DropdownMenuTrigger>

    <DropdownMenuContent
      :align="align"
      :collision-padding="12"
      class="w-(--radix-dropdown-menu-trigger-width) max-w-[calc(100vw-1.5rem)] min-w-64 p-1"
    >
      <DropdownMenuItem class="items-start gap-3" @select="copy_prompt">
        <Copy class="mt-0.5 size-4 shrink-0" />
        <div class="flex flex-col">
          <span>{{ $t('ask_ai.copy.title') }}</span>
          <span class="text-xs text-foreground-secondary">
            {{ $t('ask_ai.copy.description') }}
          </span>
        </div>
      </DropdownMenuItem>
      <DropdownMenuItem
        v-for="link in ai_links"
        :key="link.key"
        as-child
        class="items-start gap-3"
      >
        <a :href="link.url" target="_blank" rel="noopener noreferrer">
          <component :is="link.icon" class="mt-0.5 size-4 shrink-0" />
          <div class="flex flex-col">
            <span class="flex items-center gap-1">
              {{ $t(`ask_ai.${link.key}.title`) }}
              <ArrowUpRight class="size-3" />
            </span>
            <span class="text-xs text-foreground-secondary">
              {{ $t(`ask_ai.${link.key}.description`) }}
            </span>
          </div>
        </a>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
