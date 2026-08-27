import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function CreateEventPage(){
  return (
    <form>

      <Label htmlFor="title">Event Title</Label>
      <Input type="text" name="title" />

      <Button type="submit" >Submit</Button>
  </form>
  )
}
