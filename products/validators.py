
from django.core.exceptions import ValidationError


class UppercaseValidator:
    def validate(self, password, user=None):
        if not any(char.isupper() for char in password):
            raise ValidationError(
                "Password must contain at least one uppercase letter."
            )

    def get_help_text(self):
        return "Your password must contain an uppercase letter."


class LowercaseValidator:
    def validate(self, password, user=None):
        if not any(char.islower() for char in password):
            raise ValidationError(
                "Password must contain at least one lowercase letter."
            )

    def get_help_text(self):
        return "Your password must contain a lowercase letter."


class NumberValidator:
    def validate(self, password, user=None):
        if not any(char.isdigit() for char in password):
            raise ValidationError(
                "Password must contain at least one number."
            )

    def get_help_text(self):
        return "Your password must contain a number."


class SpecialCharacterValidator:
    def validate(self, password, user=None):
        if not any(not char.isalnum() for char in password):
            raise ValidationError(
                "Password must contain at least one special character."
            )

    def get_help_text(self):
        return "Your password must contain a special character."
