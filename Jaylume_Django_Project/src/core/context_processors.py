from .models import SiteConfig

def site_config_processor(request):
    try:
        site_config = SiteConfig.objects.filter(is_active=True).first()
    except Exception:
        site_config = None
    return {'site_config': site_config}
