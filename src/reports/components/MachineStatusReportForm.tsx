import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {useEffect, useState} from 'react';
import { z } from 'zod';
import { Check, ChevronsUpDown } from 'lucide-react';
import useSWR from 'swr';
import { getAll, getById } from '@/api';
import type { Site } from '@/types/site';
import type { Machine, MachineMetricWithDate } from '@/types/machine';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Link } from 'react-router-dom';
import AsyncData from '@/components/AsyncData';
import { pdf } from '@react-pdf/renderer';
import MachineStatusPdf from './pdf/MachineStatusPdf';
import { useTranslation } from 'react-i18next';

const formSchema = z.object({
  site_id: z.number({
    required_error: 'Please select a site',
  }),
  machine_id: z.number({
    required_error: 'Please select a machine',
  }),
});

export default function MachineStatusReportForm() {

  const {
    data: sites = [],
    error: sitesError,
    isLoading: sitesLoading,
  } = useSWR<Site[]>('sites/overview', getAll);

  const [selectedSite, setSelectedSite] = useState<Site>();
  useEffect(() => {
    if (sites.length > 0 && !selectedSite) {
      setSelectedSite(sites[0]);
    }
  }, [sitesLoading, selectedSite, sites]);

  const {
    data: machines = [],
    error: machinesError,
    isLoading: machinesLoading,
  } = useSWR<Machine[]>(selectedSite ? `/machines/sites/${selectedSite.id}/overview` : null, getAll);

  const [selectedMachine, setSelectedMachine] = useState<Machine>();
  useEffect(() => {
    if (machines.length > 0 && !selectedMachine) {
      setSelectedMachine(machines[0]);
    }
  }, [machinesLoading, selectedSite, selectedMachine, machines]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      site_id: selectedSite?.id ?? undefined,
      machine_id: selectedMachine?.id ?? undefined,
    },
  });

  const { t } = useTranslation();

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const machine: Machine = await getById(`/machines/${values.machine_id}`);

      const machineMetrics: MachineMetricWithDate[] = await getById(`/machines/${values.machine_id}/metrics`);

      const blob = await pdf(
        <MachineStatusPdf
          machine={machine}
          machineMetrics={machineMetrics}
        />,
      ).toBlob();

      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
    }
  }

  return (
    <AsyncData error={sitesError} loading={sitesLoading}>
      <AsyncData error={machinesError} loading={machinesLoading}>
        <Form {...form} >
          <div className="bg-white p-6 rounded-lg shadow-md w-full lg:w-[70%]">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-left border-b-2 pb-5">{t('formAsk')}</h2>
            </div>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
                <FormField
                  control={form.control}
                  name="site_id"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>{t('selectSite')}</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              role="combobox"
                              className={cn(
                                'w-full justify-between',
                                !field.value && 'text-muted-foreground',
                              )}
                            >
                              {field.value
                                ? sites.find((site) => site.id === field.value)?.name
                                : t('selectSite')}
                              <ChevronsUpDown className="opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-full p-0">
                          <Command>
                            <CommandInput placeholder={t('searchSite')} />
                            <CommandList>
                              <CommandEmpty>{t('noSite')}</CommandEmpty>
                              <CommandGroup>
                                {sites?.map((site) => (
                                  <CommandItem
                                    key={site.id}
                                    value={site.name}
                                    onSelect={() => {
                                      field.onChange(site.id);
                                      setSelectedSite(site);
                                    }}
                                  >
                                    {site.name}
                                    <Check
                                      className={cn(
                                        'ml-auto',
                                        site.id === field.value ? 'opacity-100' : 'opacity-0',
                                      )}
                                    />
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="machine_id"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>{t('selectMachine')}</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              role="combobox"
                              className={cn(
                                'w-full justify-between',
                                !field.value && 'text-muted-foreground',
                              )}
                            >
                              {field.value
                                ? machines.find((machine) => machine.id === field.value)?.name
                                : t('selectMachine')}
                              <ChevronsUpDown className="opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-full p-0">
                          <Command>
                            <CommandInput placeholder={t('searchMachine')} />
                            <CommandList>
                              <CommandEmpty>{t('noMachine')}</CommandEmpty>
                              <CommandGroup>
                                {machines?.map((machine) => (
                                  <CommandItem
                                    key={machine.id}
                                    value={machine.name}
                                    onSelect={() => {
                                      field.onChange(machine.id);
                                      setSelectedMachine(machine);
                                    }}
                                  >
                                    {machine.name}
                                    <Check
                                      className={cn(
                                        'ml-auto',
                                        machine.id === field.value ? 'opacity-100' : 'opacity-0',
                                      )}
                                    />
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex justify-end mt-10">
                <Button className="bg-transparent text-black hover:text-blue-500 hover:bg-transparent shadow-none">
                  <Link to={'/reports'}>{t('cancel')}</Link>
                </Button>
                <Button
                  type="submit"
                  className="cursor-pointer bg-red-700 text-white hover:bg-red-800"
                >
                  {t('submit')}
                </Button>
              </div>
            </form>
          </div>
        </Form>
      </AsyncData>
    </AsyncData>
  );
}
