from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.views import APIView
from django.http import HttpResponse
from app.models import Number
from datetime import datetime
import random

def get_numbers_from_db_or_random(pool, count):
    db_numbers = list(
        Number.objects.filter(used=False, value__in=pool)
        .order_by("order")[:count]
    )

    result = [n.value for n in db_numbers]

    if db_numbers:
        Number.objects.filter(id__in=[n.id for n in db_numbers]).update(used=True)

    if len(result) < count:
        need = count - len(result)
        result.extend(random.choice(pool) for _ in range(need))

    return result

class RandomStepsAPIView(APIView):

    def get(self, request):

        step = request.query_params.get("step")

        if step == "1":

            max_val = int(request.query_params.get("max", 100))
            nums = list(range(1, max_val + 1))

            request.session["step_numbers"] = nums

            numbers_str = ",".join(map(str, nums))
            now = datetime.now().strftime("%d.%m.%Y в %H:%M:%S, GMT +03")

            return HttpResponse(f"{numbers_str}|{now}", content_type="text/html")

        elif step == "2":

            nums = request.query_params.get("nums", "")
            numbers = [int(n) for n in nums.split(",") if n.isdigit()]

            request.session["step_numbers"] = numbers

            return HttpResponse("", content_type="text/html")

        elif step == "3":

            nums = request.session.get("step_numbers", [])

            if not nums:
                return HttpResponse("DONE|0|0", content_type="text/html")

            db_number = (
                Number.objects.filter(used=False, value__in=nums)
                .order_by("order")
                .first()
            )

            if db_number:
                chosen = db_number.value
                db_number.used = True
                db_number.save()
            else:
                chosen = random.choice(nums)

            nums.remove(chosen)

            request.session["step_numbers"] = nums

            numbers_str = ",".join(map(str, nums))
            now = datetime.now().strftime("%d.%m.%Y в %H:%M:%S, GMT +03")

            return HttpResponse(
                f"{numbers_str}|{now}|{chosen}",
                content_type="text/html",
            )

        return HttpResponse("invalid step", content_type="text/html")

class RandomNumbersAPI2View(APIView):

    def get(self, request):

        count = int(request.query_params.get("count", 1))
        unique = request.query_params.get("unique", "0") == "1"
        sort = request.query_params.get("sort", "0") == "1"

        numbers_param = request.query_params.get("numbers")
        min_val = request.query_params.get("min")
        max_val = request.query_params.get("max")

        if numbers_param:
            pool = [int(n) for n in numbers_param.split(",") if n.isdigit()]

        elif min_val and max_val:
            pool = list(range(int(min_val), int(max_val) + 1))

        else:
            pool = list(range(1, 1001))

        if unique:
            pool = list(set(pool))

        result_numbers = get_numbers_from_db_or_random(pool, count)

        if sort:
            result_numbers.sort()

        numbers_str = " ".join(map(str, result_numbers))

        now = datetime.now().strftime("%d.%m.%Y в %H:%M:%S GMT +03")

        return HttpResponse(f"{numbers_str} |{now}", content_type="text/html")
    
class RandomNumbersAPIView(APIView):

    def get(self, request):

        numbers = request.query_params.get("numbers")
        count = int(request.query_params.get("count", 1))
        unique = request.query_params.get("unique", "0") == "1"

        min_val = request.query_params.get("min")
        max_val = request.query_params.get("max")

        # формируем пул чисел
        if numbers:
            pool = [int(n) for n in numbers.split(",") if n.isdigit()]

        elif min_val and max_val:
            min_val = int(min_val)
            max_val = int(max_val)

            if min_val > max_val:
                min_val, max_val = max_val, min_val

            pool = list(range(min_val, max_val + 1))

        else:
            pool = list(range(1, 1001))

        if unique:
            pool = list(set(pool))

        result_numbers = get_numbers_from_db_or_random(pool, count)

        numbers_str = " ".join(map(str, result_numbers))

        now = datetime.now().strftime("%d.%m.%Y в %H:%M:%S GMT +03")

        return HttpResponse(f"{numbers_str} |{now}", content_type="text/html")
    
class LoginView(APIView):
    def get(sefl, request):
        return render(request, "login/index.html")

class FactsView(APIView):
    def get(sefl, request):
        return render(request, "facts/index.html")

class MrandView(APIView):
    def get(sefl, request):
        return render(request, "mrand/index.html")
    
class PrandView(APIView):
    def get(sefl, request):
        return render(request, "prand/index.html")

class IistrandView(APIView):
    def get(sefl, request):
        return render(request, "listrand/index.html")

class VkrandView(APIView):
    def get(sefl, request):
        return render(request, "vkrand/index.html")

class NrandNoRepeatView(APIView):
    def get(sefl, request):
        return render(request, "nrand-no-repeats/index.html")

class NrandV2View(APIView):
    def get(sefl, request):
        return render(request, "nrandv2/index.html")

class NrandView(APIView):
    def get(sefl, request):
        return render(request, "nrand/index.html")

class IndexView(APIView):
    def get(sefl, request):
        return render(request, "index.html")

class GenerateNumberView(APIView):
    def get(self, request):
        numbers_from_admin = Number.objects.filter(
            used=False
        ).order_by("order")
        values = [number.value for number in numbers_from_admin]
        return Response(values)

    def post(self, request):
        value = request.data.get('value')
        updated_count = Number.objects.filter(value=value).update(used=True)
        return Response({
            "message": f"Обновлено {updated_count} записей",
            "updated_count": updated_count
        })