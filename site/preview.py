"""Serves the built site in out/ on this computer only."""
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import sys


class Server(ThreadingHTTPServer):
    request_queue_size = 128  # the default of 5 drops files when a page asks for many at once


out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8770
Server(("127.0.0.1", port), partial(SimpleHTTPRequestHandler, directory=out)).serve_forever()
