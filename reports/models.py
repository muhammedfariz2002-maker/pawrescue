from django.db import models
#first model for abandoned pet report
class AbondonedPetReport(models.Model):
    reporter_name=models.CharField(max_length=100)
    reporter_email=models.EmailField()
    reporter_phone=models.CharField(max_length=15, blank=True)
    pet_type=models.CharField(max_length=50)
    description=models.TextField()
    photo=models.ImageField(upload_to='abandoned_pets/', blank=True, null=True)
    location=models.CharField(max_length=255)
    report_date=models.DateTimeField(auto_now_add=True)
    status=models.CharField(max_length=50, default='new')

    def __str__(self):
        return f"Report by {self.reporter_name} on {self.report_date.strftime('%Y-%m-%d')}"

#second model for rescued pet
class RescuedPet(models.Model):
    name=models.CharField(max_length=100,blank=True)
    species=models.CharField(max_length=50)
    rescue_date=models.DateTimeField(auto_now_add=True)
    photo=models.ImageField(upload_to='rescued_pets/', blank=True, null=True)
    rescue_story=models.TextField(blank=True)

    def __str__(self):
        return self.name if self.name else f"Rescued {self.species} on {self.rescue_date.strftime('%Y-%m-%d')}"
#third model for testimonials
class Testimonial(models.Model):
    author_name=models.CharField(max_length=100)
    story=models.TextField()
    pet=models.ForeignKey(RescuedPet, on_delete=models.SET_NULL, null=True, blank=True)
    date=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Testimonial by {self.author_name} on {self.date.strftime('%Y-%m-%d')}"
#fourth model for contact messages
class ContactMessage(models.Model):
    name=models.CharField(max_length=100)
    email=models.EmailField()
    subject=models.CharField(max_length=200)
    message=models.TextField()
    created_at=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.subject}: {self.name}"
#fifth model for team members
class TeamMember(models.Model):
    name=models.CharField(max_length=100)
    role=models.CharField(max_length=100)
    bio=models.TextField(blank=True)
    photo=models.ImageField(upload_to='team_members/', blank=True, null=True)

    def __str__(self):
        return self.name

