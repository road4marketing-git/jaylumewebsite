from django.db import models

class SiteConfig(models.Model):
    LOGO_TYPE_CHOICES = (
        ('image', 'Image Logo'),
        ('text', 'Text Logo'),
    )
    name = models.CharField(max_length=255, default="Jaylume Configuration")
    logo_type = models.CharField(max_length=10, choices=LOGO_TYPE_CHOICES, default='image', help_text="Choose whether to display an image or text for the logo.")
    logo_text = models.CharField(max_length=255, blank=True, null=True, help_text="If 'Text Logo' is selected, this text will be displayed instead of the images.")
    logo_light = models.ImageField(upload_to="logos/", blank=True, null=True, help_text="Used when the site is in Light Mode (usually a dark colored logo). Recommended: PNG or SVG, transparent background. Standard height: 40px - 60px.")
    logo_dark = models.ImageField(upload_to="logos/", blank=True, null=True, help_text="Used when the site is in Dark Mode (usually a light colored logo). Recommended: PNG or SVG, transparent background. Standard height: 40px - 60px.")
    favicon = models.ImageField(upload_to="logos/", blank=True, null=True, help_text="Browser tab icon. Recommended format: .ico, .png, or .svg. Standard size: 32x32px or 64x64px.")
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = "Site Configuration"
        verbose_name_plural = "Site Configurations"

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if self.is_active:
            SiteConfig.objects.filter(is_active=True).update(is_active=False)
        super().save(*args, **kwargs)
