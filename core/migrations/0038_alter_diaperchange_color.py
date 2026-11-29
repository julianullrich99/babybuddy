from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("core", "0037_activity_activitytype"),
    ]

    operations = [
        migrations.AlterField(
            model_name="diaperchange",
            name="color",
            field=models.CharField(
                blank=True,
                choices=[
                    ("black", "Black"),
                    ("brown", "Brown"),
                    ("green", "Green"),
                    ("orange", "Orange"),
                    ("yellow", "Yellow"),
                ],
                max_length=255,
                verbose_name="Color",
            ),
        ),
    ]
