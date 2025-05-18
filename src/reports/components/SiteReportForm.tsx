import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Check, ChevronsUpDown } from 'lucide-react';
import useSWR from 'swr';
import { getAll } from '@/api';
import type { Site } from '@/types/site';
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
import SiteReportPdf from './pdf/SiteReportPdf';
import { pdf } from '@react-pdf/renderer';
import { getById } from '@/api';
import type { SiteMetric } from '@/types/site';
import { useTranslation } from 'react-i18next';

const formSchema = z.object({
  site_id: z.number({
    required_error: 'Please select a site',
  }),
});

export default function SiteReportForm() {

  const {
    data: sites = [],
    error: sitesError,
    isLoading: sitesLoading,
  } = useSWR<Site[]>('sites/overview', getAll);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      site_id: undefined,
    },
  });

  const { t } = useTranslation();

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const site: Site = await getById(`/sites/${values.site_id}`);

      const siteMetrics: SiteMetric[] = await getById(`/sites/${values.site_id}/metrics`);

      const blob = await pdf(
        <SiteReportPdf
          site={site}
          siteMetrics={siteMetrics}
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
      <Form {...form}>
        <div className="bg-white p-6 rounded-lg shadow-md w-full lg:w-[70%]">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-left border-b-2 pb-5">{t('formAsk')}</h2>
          </div>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex flex-wrap w-full gap-4">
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
                                  onSelect={() => field.onChange(site.id)}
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
  );
}
