<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import {
  ArrowUpRight,
  ChevronDown,
  Copy,
  MessageCircle,
  Sparkles,
} from 'lucide-vue-next'
import { useToast } from '~/components/ui/toast'

const props = defineProps<{
  prompt: string
  label: string
  class?: HTMLAttributes['class']
}>()

const { copy } = useClipboard({ legacy: true })
const { toast } = useToast()
const { t } = useI18n()

const copy_prompt = async () => {
  await copy(props.prompt)
  toast({ description: t('ask_ai.copied') })
}

const open_in = (url: string) =>
  window.open(
    `${url}${encodeURIComponent(props.prompt)}`,
    '_blank',
    'noopener,noreferrer',
  )
</script>

<template>
  <div :class="cn('flex', props.class)">
    <button
      class="button-secondary flex-1 justify-center gap-2 rounded-r-none px-4 py-2"
      @click="copy_prompt"
    >
      <Sparkles class="size-[1em]" />
      {{ label }}
    </button>

    <DropdownMenu>
      <DropdownMenuTrigger
        class="button-secondary rounded-l-none border-l-0 p-2"
        :aria-label="$t('ask_ai.more_options')"
      >
        <ChevronDown class="size-[1em]" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" class="w-64">
        <DropdownMenuItem class="items-start gap-3" @click="copy_prompt">
          <Copy class="mt-0.5 size-4 shrink-0" />
          <div class="flex flex-col">
            <span>{{ $t('ask_ai.copy.title') }}</span>
            <span class="text-xs text-foreground-secondary">
              {{ $t('ask_ai.copy.description') }}
            </span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem
          class="items-start gap-3"
          @click="open_in('https://claude.ai/new?q=')"
        >
          <MessageCircle class="mt-0.5 size-4 shrink-0" />
          <div class="flex flex-col">
            <span class="flex items-center gap-1">
              {{ $t('ask_ai.claude.title') }}
              <ArrowUpRight class="size-3" />
            </span>
            <span class="text-xs text-foreground-secondary">
              {{ $t('ask_ai.claude.description') }}
            </span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem
          class="items-start gap-3"
          @click="open_in('https://chatgpt.com/?hints=search&q=')"
        >
          <MessageCircle class="mt-0.5 size-4 shrink-0" />
          <div class="flex flex-col">
            <span class="flex items-center gap-1">
              {{ $t('ask_ai.chatgpt.title') }}
              <ArrowUpRight class="size-3" />
            </span>
            <span class="text-xs text-foreground-secondary">
              {{ $t('ask_ai.chatgpt.description') }}
            </span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>
