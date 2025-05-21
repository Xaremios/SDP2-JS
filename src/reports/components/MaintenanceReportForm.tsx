import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useEffect, useMemo, useState } from 'react';
import { z } from 'zod';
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
import { Check, ChevronsUpDown } from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { User } from '@/types/user';
import { useTranslation } from 'react-i18next';
import { pdf } from '@react-pdf/renderer';
import MaintenanceReportPdf from './pdf/MaintenanceReportPdf';
import { DatePicker } from '@/components/DatePicker';
import { Link } from 'react-router-dom';

const actionsList = [
  'actions.cleanMachine',
  'actions.replacePart',
  'actions.safetyCheck',
  'actions.softwareUpdate',
  'actions.recalibration',
  'actions.reset',
  'actions.other',
] as const;

function useFormSchema() {
  const { t } = useTranslation();

  return useMemo(() => {
    return z.object({
      date: z.date({ required_error: t('pickADate') }),
      time: z.string({ required_error: t('pickATime') }).regex(/^\d{1,2}:\d{2}$/, t('timeFormat')),
      technician_id: z.number({ required_error: t('pickATechnician') }),
      site_id: z.number({ required_error: t('pickASite') }),
      machine_id: z.number({ required_error: t('pickAMachine') }),
      maintenance_type: z.string({ required_error: t('pickAMaintenanceType') }),
      actions: z
        .array(z.enum(actionsList))
        .min(1, t('chooseMinimumOneAction')),
      documentation: z
        .string({ required_error: t('fillInTheMaintenanceReport') }),
    });
  }, [t]);
}

export default function MaintenanceReportForm() {
  const formSchema = useFormSchema();
  const { t } = useTranslation();

  const { data: sites = [] } = useSWR<Site[]>('sites/overview', getAll);
  const { data: techs = [] } = useSWR<User[]>('users?role=TECHNICIAN', getAll);

  const [selectedSite, setSelectedSite] = useState<Site>();
  useEffect(() => {
    if (sites.length && !selectedSite) setSelectedSite(sites[0]);
  }, [sites, selectedSite]);

  const { data: machines = [] } = useSWR<Machine[]>(
    selectedSite ? `/sites/${selectedSite.id}/machines/overview` : null,
    getAll,
  );
  const [selectedMachine, setSelectedMachine] = useState<Machine>();
  useEffect(() => {
    if (machines.length && !selectedMachine) setSelectedMachine(machines[0]);
  }, [machines, selectedMachine]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      date: new Date(),
      time: '',
      technician_id: techs[0]?.id,
      site_id: sites[0]?.id,
      machine_id: machines[0]?.id,
      maintenance_type: '',
      actions: [],
      documentation: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const tech = techs.find((t) => t.id === values.technician_id);

      const machine: Machine = await getById(`/machines/${values.machine_id}`);

      const machineMetrics: MachineMetricWithDate[] = await getById(`/machines/${values.machine_id}/metrics`);

      const reportData = {
        date: values.date,
        time: values.time,
        technicianName: tech?.firstname + ' ' + tech?.lastname,
        siteName: selectedSite?.name,
        maintenanceType: values.maintenance_type,
        actionsPerformed: values.actions,
        documentation: values.documentation,
      };

      const blob = await pdf(
        <MaintenanceReportPdf
          report={reportData}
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
    <Form {...form}>
      <div className="bg-white p-6 rounded-lg shadow-md w-full lg:w-3/4">
        <h2 className="text-xl font-bold border-b pb-4 mb-6">
          {t('generateReport')}
        </h2>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('maintenanceDate')}</FormLabel>
                <FormControl>
                  <DatePicker
                    date={field.value}
                    setDate={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('hour')}</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="13:00" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="technician_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('technician')}</FormLabel>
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
                        {techs.find((t) => t.id === field.value)?.firstname || t('select')}
                        <ChevronsUpDown className="opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder={t('findTechnician')} />
                      <CommandList>
                        <CommandEmpty>{t('noTechnicianFound')}</CommandEmpty>
                        <CommandGroup>
                          {techs.map((tech) => (
                            <CommandItem
                              key={tech.id}
                              onSelect={() => field.onChange(tech.id)}
                            >
                              {tech.firstname + ' ' + tech.lastname}
                              <Check
                                className={cn(
                                  'ml-auto',
                                  tech.id === field.value ? 'opacity-100' : 'opacity-0',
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
            name="site_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('site')}</FormLabel>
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
                        {sites.find((s) => s.id === field.value)?.name || t('select')}
                        <ChevronsUpDown className="opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder={t('findSite')} />
                      <CommandList>
                        <CommandEmpty>{t('noSiteFound')}</CommandEmpty>
                        <CommandGroup>
                          {sites.map((site) => (
                            <CommandItem
                              key={site.id}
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
              <FormItem>
                <FormLabel>{t('machine')}</FormLabel>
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
                        {machines.find((m) => m.id === field.value)?.name || t('select')}
                        <ChevronsUpDown className="opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder={t('findMachine')} />
                      <CommandList>
                        <CommandEmpty>{t('noMachineFound')}</CommandEmpty>
                        <CommandGroup>
                          {machines.map((machine) => (
                            <CommandItem
                              key={machine.id}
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

          <FormField
            control={form.control}
            name="maintenance_type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('maintenanceType')}</FormLabel>
                <FormControl>
                  <select
                    {...field}
                    className="w-full border rounded px-3 py-2"
                  >
                    <option value="">{t('select')}</option>
                    <option value="preventive">{t('preventive')}</option>
                    <option value="corrective">{t('corrective')}</option>
                    <option value="predictive">{t('predictive')}</option>
                    <option value="calibration">{t('calibration')}</option>
                    <option value="inspection">{t('inspection')}</option>
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="actions"
            render={({ field }) => (
              <FormItem className="lg:col-span-2">
                <FormLabel>{t('executedActions')}</FormLabel>
                <div className="grid grid-cols-2 gap-2">
                  {actionsList.map((action) => (
                    <label key={action} className="flex items-center space-x-2">
                      <Checkbox
                        checked={field.value.includes(action)}
                        onCheckedChange={(checked) => {
                          const next = checked
                            ? [...field.value, action]
                            : field.value.filter((a) => a !== action);
                          field.onChange(next);
                        }}
                      />
                      <span>{t(action)}</span>
                    </label>
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="documentation"
            render={({ field }) => (
              <FormItem className="lg:col-span-2">
                <FormLabel>{t('maintenanceDocumentation')}</FormLabel>
                <FormControl>
                  <Textarea {...field} rows={6} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex justify-end mt-10 lg:col-span-2">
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
  );
}
