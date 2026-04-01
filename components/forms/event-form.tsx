import { Event } from "@prisma/client";
import { saveEventAction } from "@/app/actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function EventForm({ event }: { event?: Event }) {
  const action = saveEventAction.bind(null, undefined as any, event?.id);
  return (
    <form action={action} className="grid gap-3 md:grid-cols-2">
      <Input name="title" placeholder="Title" defaultValue={event?.title} />
      <Input name="category" placeholder="Category" defaultValue={event?.category} />
      <Input name="city" placeholder="City" defaultValue={event?.city} />
      <Input name="address" placeholder="Address" defaultValue={event?.address} />
      <Input name="capacity" type="number" placeholder="Capacity" defaultValue={event?.capacity} />
      <Input name="price" type="number" step="0.01" placeholder="Price" defaultValue={event?.price.toString()} />
      <Input name="publicationFee" type="number" step="0.01" placeholder="Publication fee" defaultValue={event?.publicationFee.toString() || "10"} />
      <Input name="tags" placeholder="tags,comma,separated" defaultValue={event?.tags.join(",")} />
      <Input name="startsAt" type="datetime-local" defaultValue={event?.startsAt.toISOString().slice(0, 16)} />
      <Input name="endsAt" type="datetime-local" defaultValue={event?.endsAt.toISOString().slice(0, 16)} />
      <Input className="md:col-span-2" name="image" placeholder="Image URL" defaultValue={event?.image || ""} />
      <Textarea className="md:col-span-2" name="summary" placeholder="Summary" defaultValue={event?.summary} />
      <Textarea className="md:col-span-2" name="description" placeholder="Description" defaultValue={event?.description} />
      <Button type="submit" className="md:col-span-2">Save Draft</Button>
    </form>
  );
}
