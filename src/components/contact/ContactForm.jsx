import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, Lock } from 'lucide-react';
import { toast } from 'sonner';

const schema = z.object({
  nome: z.string().min(2, 'Informe seu nome completo'),
  email: z.string().email('Informe um e-mail válido'),
  whatsapp: z.string().min(10, 'Informe seu WhatsApp'),
  empresa: z.string().min(1, 'Informe o nome da empresa'),
  tamanho: z.string().min(1, 'Selecione o tamanho da operação'),
  dor: z.string().min(1, 'Selecione sua principal dor'),
  mensagem: z.string().optional(),
});

const tamanhoOptions = [
  'Até 50 pedidos/dia',
  '50–200 pedidos/dia',
  '200–500 pedidos/dia',
  'Acima de 500 pedidos/dia',
];

const dorOptions = [
  'Sistemas que não se integram',
  'Processos manuais que não escalam',
  'Estoque desatualizado ou impreciso',
  'Expedição lenta ou com erros',
  'Emissão de documentos fiscais manual',
  'Outro',
];

export default function ContactForm() {
  const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { tamanho: '', dor: '' },
  });

  const onSubmit = (data) => {
    toast.success('Mensagem enviada! Entraremos em contato em até 24h.');
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <Label htmlFor="nome" className="text-sm font-medium text-vecta-dark">Nome completo</Label>
        <Input id="nome" {...register('nome')} className="mt-1.5" placeholder="Seu nome" />
        {errors.nome && <p className="text-xs text-vecta-red mt-1">{errors.nome.message}</p>}
      </div>

      <div>
        <Label htmlFor="email" className="text-sm font-medium text-vecta-dark">E-mail corporativo</Label>
        <Input id="email" type="email" {...register('email')} className="mt-1.5" placeholder="seu@empresa.com.br" />
        {errors.email && <p className="text-xs text-vecta-red mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <Label htmlFor="whatsapp" className="text-sm font-medium text-vecta-dark">WhatsApp</Label>
        <Input id="whatsapp" {...register('whatsapp')} className="mt-1.5" placeholder="(11) 99999-9999" />
        {errors.whatsapp && <p className="text-xs text-vecta-red mt-1">{errors.whatsapp.message}</p>}
      </div>

      <div>
        <Label htmlFor="empresa" className="text-sm font-medium text-vecta-dark">Empresa</Label>
        <Input id="empresa" {...register('empresa')} className="mt-1.5" placeholder="Nome da empresa" />
        {errors.empresa && <p className="text-xs text-vecta-red mt-1">{errors.empresa.message}</p>}
      </div>

      <div>
        <Label className="text-sm font-medium text-vecta-dark">Qual o tamanho da sua operação?</Label>
        <Select onValueChange={(v) => setValue('tamanho', v)}>
          <SelectTrigger className="mt-1.5">
            <SelectValue placeholder="Selecione..." />
          </SelectTrigger>
          <SelectContent>
            {tamanhoOptions.map((o) => (
              <SelectItem key={o} value={o}>{o}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.tamanho && <p className="text-xs text-vecta-red mt-1">{errors.tamanho.message}</p>}
      </div>

      <div>
        <Label className="text-sm font-medium text-vecta-dark">Qual sua principal dor hoje?</Label>
        <Select onValueChange={(v) => setValue('dor', v)}>
          <SelectTrigger className="mt-1.5">
            <SelectValue placeholder="Selecione..." />
          </SelectTrigger>
          <SelectContent>
            {dorOptions.map((o) => (
              <SelectItem key={o} value={o}>{o}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.dor && <p className="text-xs text-vecta-red mt-1">{errors.dor.message}</p>}
      </div>

      <div>
        <Label htmlFor="mensagem" className="text-sm font-medium text-vecta-dark">Conte um pouco mais sobre sua operação <span className="text-vecta-muted">(opcional)</span></Label>
        <Textarea id="mensagem" {...register('mensagem')} className="mt-1.5 min-h-[100px]" placeholder="Descreva brevemente..." />
      </div>

      <button
        type="submit"
        className="shimmer-btn w-full flex items-center justify-center gap-2 bg-vecta-red text-white font-semibold py-3.5 rounded-lg hover:bg-vecta-red/90 transition-colors text-sm md:text-base"
        aria-label="Quero meu diagnóstico gratuito"
      >
        Quero meu diagnóstico gratuito
        <ArrowRight className="w-4 h-4" />
      </button>

      <p className="flex items-center gap-1.5 text-xs text-vecta-muted justify-center">
        <Lock className="w-3 h-3" />
        Resposta de um especialista em até 24h · Sem pressão · Sem pacote padrão
      </p>
    </form>
  );
}