## File dedicated to decode the Youtube video

from flask import Blueprint
import openpyxl

decode_bp = Blueprint('decode', __name__)

## Checking connection to the route
@decode_bp.route('/check')
def decode_check():
  print("Decoding routing is working")

## Route dedicated to decode the Excel file
@decode_bp.route('/file')
def decode_video(filename):

  wb = openpyxl.load_workbook(filename)
  sheet = wb.active