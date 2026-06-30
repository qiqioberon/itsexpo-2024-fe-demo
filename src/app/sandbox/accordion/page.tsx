import Button from '@/components/buttons/Button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function page() {
  return (
    <section className='flex min-h-screen items-center justify-center'>
      <Accordion type='single' collapsible className='w-[90%] md:w-[50%]'>
        <AccordionItem value='item-1'>
          <AccordionTrigger>Question 1</AccordionTrigger>
          <AccordionContent className='space-y-5'>
            This is just a dummy text that has been inserted as a placeholder
            for future content. While it may seem insignificant at first glance,
            the use of dummy text is a common practice in the design and
            publishing industry, as it allows designers and developers to
            visualize the layout and overall aesthetic of a project without
            being distracted by the actual content.
            <br />
            <Button variant='info' className='font-bold text-black'>
              Text Only
            </Button>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value='item-2'>
          <AccordionTrigger>Question 2</AccordionTrigger>
          <AccordionContent className='space-y-5'>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsam,
            soluta?
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value='item-3'>
          <AccordionTrigger>Question 3</AccordionTrigger>
          <AccordionContent className='space-y-5'>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolore
            tempora iste unde, mollitia fugiat accusantium officia ut dolor
            deserunt at.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
