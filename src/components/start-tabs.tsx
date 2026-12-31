'use client';
import { Tabs } from '@base-ui/react/tabs';

const terminalCmd = `blood new my-api --name my_api
cd my-api
blood pkg add github:Hemorva-HQ/hemorva@v0.1.0
# write your service, layer, and provide block in main.blood
blood run
# open http://127.0.0.1:8080/docs`;

const agentCmd = `npx skills add Hemorva-HQ/skills --skill hemorva
# then build in your blood new + blood pkg add project`;

export function StartTabs() {
  return (
    <div>
      <Tabs.Root defaultValue="terminal">
        <Tabs.List
          aria-label="Start with a terminal or an agent"
          className="mb-0 flex gap-0 border-2 border-nb-ink bg-nb-cream shadow-nb-sm"
        >
          <Tabs.Tab
            value="terminal"
            className="min-h-11 border-r-2 border-nb-ink px-4 py-2 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-nb-ink data-[active]:bg-nb-red data-[active]:text-white"
          >
            terminal
          </Tabs.Tab>
          <Tabs.Tab
            value="agent"
            className="min-h-11 px-4 py-2 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-nb-ink data-[active]:bg-nb-red data-[active]:text-white"
          >
            agent
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel
          value="terminal"
          className="overflow-auto border-2 border-t-0 border-nb-ink bg-nb-ink p-[18px_20px] font-mono text-[15px] leading-[1.6] text-nb-paper shadow-nb dark:bg-fd-card dark:text-fd-foreground"
        >
          <pre className="m-0 whitespace-pre-wrap">{terminalCmd}</pre>
        </Tabs.Panel>

        <Tabs.Panel
          value="agent"
          className="overflow-auto border-2 border-t-0 border-nb-ink bg-nb-ink p-[18px_20px] font-mono text-[15px] leading-[1.6] text-nb-paper shadow-nb dark:bg-fd-card dark:text-fd-foreground"
        >
          <pre className="m-0 whitespace-pre-wrap">{agentCmd}</pre>
        </Tabs.Panel>
      </Tabs.Root>
    </div>
  );
}